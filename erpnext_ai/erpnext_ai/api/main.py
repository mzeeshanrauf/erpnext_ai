"""
erpnext_ai/erpnext_ai/api/main.py
Whitelisted endpoints powered by Groq (free tier).
"""

import json
import frappe
from frappe import _


def _get_client():
    from groq import Groq
    api_key = frappe.utils.password.get_decrypted_password(
        "ERPNext AI Settings", "ERPNext AI Settings", "api_key"
    )
    if not api_key:
        frappe.throw(_("Please configure your Groq API key in ERPNext AI Settings."))
    return Groq(api_key=api_key)


def _get_model():
    model = frappe.db.get_single_value("ERPNext AI Settings", "model")
    return model or "llama-3.3-70b-versatile"


# ── CHAT ──────────────────────────────────────────────────────────
@frappe.whitelist()
def chat(message: str, history: str = "[]"):
    frappe.only_for("AI User")

    history_list = json.loads(history)
    company = frappe.defaults.get_user_default("company") or "your company"

    system_prompt = f"""You are an expert ERPNext business assistant for {company}.
You help users with sales, purchases, inventory, accounts, HR and general business queries.
Be concise, professional, and actionable.
Today's date: {frappe.utils.today()}. Current user: {frappe.session.user}."""

    messages = (
        [{"role": "system", "content": system_prompt}]
        + history_list
        + [{"role": "user", "content": message}]
    )

    client = _get_client()
    response = client.chat.completions.create(
        model=_get_model(),
        max_tokens=1000,
        messages=messages,
    )
    return response.choices[0].message.content


# ── ANALYTICS ─────────────────────────────────────────────────────
@frappe.whitelist()
def get_analytics_snapshot():
    frappe.only_for("AI User")

    today = frappe.utils.today()
    month_start = frappe.utils.get_first_day(today)

    def safe_query(sql, values=None):
        try:
            return frappe.db.sql(sql, values or [], as_dict=True)
        except Exception:
            return []

    sales = safe_query(
        "SELECT SUM(grand_total) as total, COUNT(*) as count FROM `tabSales Invoice` WHERE docstatus=1 AND posting_date >= %s",
        [month_start],
    )
    purchases = safe_query(
        "SELECT SUM(grand_total) as total, COUNT(*) as count FROM `tabPurchase Invoice` WHERE docstatus=1 AND posting_date >= %s",
        [month_start],
    )
    top_items = safe_query(
        """SELECT si.item_name, SUM(si.qty) as qty, SUM(si.amount) as amount
           FROM `tabSales Invoice Item` si
           JOIN `tabSales Invoice` s ON s.name = si.parent
           WHERE s.docstatus=1 AND s.posting_date >= %s
           GROUP BY si.item_name ORDER BY amount DESC LIMIT 5""",
        [month_start],
    )
    receivables = safe_query(
        "SELECT SUM(outstanding_amount) as total, COUNT(*) as count FROM `tabSales Invoice` WHERE docstatus=1 AND outstanding_amount > 0"
    )
    stock = safe_query("SELECT SUM(stock_value) as total FROM `tabBin`")
    open_po = safe_query(
        "SELECT COUNT(*) as count, SUM(grand_total) as total FROM `tabPurchase Order` WHERE docstatus=1 AND status NOT IN ('Completed','Cancelled')"
    )

    return {
        "sales": sales[0] if sales else {},
        "purchases": purchases[0] if purchases else {},
        "top_items": top_items,
        "receivables": receivables[0] if receivables else {},
        "stock_value": stock[0] if stock else {},
        "open_purchase_orders": open_po[0] if open_po else {},
        "as_of": today,
        "month_start": str(month_start),
    }


@frappe.whitelist()
def analyze_data(context: str):
    frappe.only_for("AI User")

    client = _get_client()
    response = client.chat.completions.create(
        model=_get_model(),
        max_tokens=1000,
        messages=[
            {
                "role": "system",
                "content": (
                    "You are an expert ERP business analyst. Given raw ERP metrics provide: "
                    "1. A 2-sentence executive summary. "
                    "2. 3 key insights as bullet points. "
                    "3. 2 recommended actions. Be specific with numbers."
                ),
            },
            {"role": "user", "content": f"Analyze this ERPNext data:\n{context}"},
        ],
    )
    return response.choices[0].message.content


# ── SMART SEARCH ──────────────────────────────────────────────────
SEARCHABLE_DOCTYPES = [
    "Sales Invoice", "Purchase Invoice", "Sales Order", "Purchase Order",
    "Customer", "Supplier", "Item", "Employee", "Payment Entry",
    "Stock Entry", "Delivery Note", "Journal Entry",
]


@frappe.whitelist()
def smart_search(query: str):
    frappe.only_for("AI User")

    client = _get_client()

    intent_response = client.chat.completions.create(
        model=_get_model(),
        max_tokens=200,
        messages=[
            {
                "role": "system",
                "content": "You are a JSON-only response bot. Never include markdown or explanation.",
            },
            {
                "role": "user",
                "content": (
                    f'Parse this ERPNext search query and return ONLY JSON:\n'
                    f'Query: "{query}"\n'
                    f'Available doctypes: {", ".join(SEARCHABLE_DOCTYPES)}\n'
                    f'Return: {{"doctype":"...","search_term":"...","filters":{{}},"explanation":"..."}}'
                ),
            },
        ],
    )

    raw = intent_response.choices[0].message.content.strip()
    raw = raw.replace("```json", "").replace("```", "").strip()

    try:
        intent = json.loads(raw)
    except Exception:
        intent = {"doctype": "Customer", "search_term": query, "filters": {}, "explanation": query}

    doctype     = intent.get("doctype", "Customer")
    term        = intent.get("search_term", query)
    filters     = intent.get("filters", {})
    explanation = intent.get("explanation", "")

    try:
        meta = frappe.get_meta(doctype)
        title_field = meta.title_field or "name"
        results = frappe.get_list(
            doctype,
            filters=filters or [],
            or_filters=[["name", "like", f"%{term}%"], [title_field, "like", f"%{term}%"]],
            fields=["name", title_field, "creation", "modified"],
            limit=10,
            order_by="modified desc",
        )
    except Exception as e:
        results = []
        frappe.log_error(str(e), "ERPNext AI Search Error")

    return {"doctype": doctype, "explanation": explanation, "results": results, "total": len(results)}
