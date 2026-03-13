import frappe


def refresh_cache():
    try:
        from erpnext_ai.erpnext_ai.api.main import get_analytics_snapshot
        snapshot = get_analytics_snapshot()
        frappe.cache().set_value("erpnext_ai_snapshot", snapshot, expires_in_sec=86400)
    except Exception as e:
        frappe.log_error(str(e), "ERPNext AI Analytics Cache")
