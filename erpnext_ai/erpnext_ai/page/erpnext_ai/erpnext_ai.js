// Auto-inject styles
(function() {
var css = `
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
:root{--ai-bg:#f5f7fa;--ai-surface:#fff;--ai-border:#e2e8f0;--ai-primary:#1a56db;--ai-primary-h:#1648c0;--ai-accent:#0ea5e9;--ai-text:#1e293b;--ai-muted:#64748b;--ai-success:#059669;--ai-warning:#d97706;--ai-danger:#dc2626;--ai-radius:10px;--ai-shadow:0 1px 4px rgba(0,0,0,.08),0 4px 16px rgba(0,0,0,.05);--font:'IBM Plex Sans',system-ui,sans-serif}
.ai-hub{font-family:var(--font);color:var(--ai-text);max-width:1100px;margin:0 auto;padding:0 0 60px}
.ai-tabs{display:flex;gap:4px;border-bottom:2px solid var(--ai-border);margin-bottom:28px}
.ai-tab{background:none;border:none;padding:12px 22px;font:500 14px var(--font);color:var(--ai-muted);cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-2px;transition:color .2s,border-color .2s;border-radius:4px 4px 0 0}
.ai-tab:hover{color:var(--ai-primary)}.ai-tab.active{color:var(--ai-primary);border-bottom-color:var(--ai-primary);background:rgba(26,86,219,.04)}
.tab-icon{margin-right:6px}.ai-panel{display:none;animation:fadeIn .25s ease}.ai-panel.active{display:block}
@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.ai-btn{font:500 13px var(--font);padding:9px 18px;border-radius:7px;border:none;cursor:pointer;transition:background .15s,transform .1s;display:inline-flex;align-items:center;gap:6px}
.ai-btn:active{transform:scale(.97)}.ai-btn.primary{background:var(--ai-primary);color:#fff}.ai-btn.primary:hover{background:var(--ai-primary-h)}
.ai-btn.secondary{background:#f1f5f9;color:var(--ai-text);border:1px solid var(--ai-border)}.ai-btn.secondary:hover{background:#e2e8f0}
.ai-btn:disabled{opacity:.55;cursor:default}.ai-link-btn{background:none;border:none;color:var(--ai-muted);font:13px var(--font);cursor:pointer;padding:4px 0;text-decoration:underline}
.ai-link-btn:hover{color:var(--ai-primary)}.hidden{display:none!important}
.chat-messages{min-height:360px;max-height:500px;overflow-y:auto;background:var(--ai-bg);border:1px solid var(--ai-border);border-radius:var(--ai-radius);padding:20px;margin-bottom:14px;scroll-behavior:smooth}
.chat-welcome{text-align:center;padding:40px 20px}.welcome-icon{font-size:48px;margin-bottom:12px}
.chat-welcome h3{margin:0 0 8px;font-size:20px;font-weight:600}.chat-welcome p{color:var(--ai-muted);margin:0 0 24px;font-size:14px}
.quick-prompts{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.quick-btn{background:white;border:1px solid var(--ai-border);border-radius:20px;padding:7px 14px;font:13px var(--font);cursor:pointer;transition:background .15s,border-color .15s}
.quick-btn:hover{background:#eff6ff;border-color:var(--ai-primary);color:var(--ai-primary)}
.chat-bubble{display:flex;gap:10px;margin-bottom:14px;align-items:flex-start}.chat-bubble.user-msg{flex-direction:row-reverse}
.bubble-avatar{font-size:20px;flex-shrink:0;margin-top:2px}
.bubble-body{background:white;border:1px solid var(--ai-border);border-radius:var(--ai-radius);padding:10px 14px;font-size:14px;line-height:1.6;max-width:78%;box-shadow:var(--ai-shadow)}
.user-msg .bubble-body{background:#eff6ff;border-color:#bfdbfe}.error-msg .bubble-body{background:#fff1f2;border-color:#fecaca;color:var(--ai-danger)}
.bubble-body h4{margin:8px 0 4px;font-size:13px;font-weight:600}.bubble-body ul{margin:6px 0;padding-left:18px}.bubble-body li{margin-bottom:3px}
.chat-input-row{display:flex;gap:10px;align-items:flex-end}
#chat-input{flex:1;border:1px solid var(--ai-border);border-radius:var(--ai-radius);padding:10px 14px;font:14px var(--font);resize:none;transition:border-color .2s}
#chat-input:focus{outline:none;border-color:var(--ai-primary);box-shadow:0 0 0 3px rgba(26,86,219,.12)}
.chat-footer{margin-top:8px;text-align:right}
.analytics-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}
.analytics-header h3{margin:0;font-size:18px;font-weight:600}
.metrics-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px;margin-bottom:28px}
.metric-card{background:white;border:1px solid var(--ai-border);border-radius:var(--ai-radius);padding:20px;box-shadow:var(--ai-shadow);position:relative;overflow:hidden}
.metric-card::before{content:'';position:absolute;top:0;left:0;width:4px;height:100%}
.metric-card.green::before{background:var(--ai-success)}.metric-card.blue::before{background:var(--ai-accent)}
.metric-card.orange::before{background:var(--ai-warning)}.metric-card.purple::before{background:#7c3aed}
.metric-card.teal::before{background:#0d9488}.metric-card.grey::before{background:var(--ai-muted)}
.metric-icon{font-size:22px;margin-bottom:8px}.metric-value{font:600 22px var(--font);margin-bottom:4px}
.metric-label{font:500 12px var(--font);color:var(--ai-muted);text-transform:uppercase;letter-spacing:.04em}
.metric-sub{font:11px var(--font);color:var(--ai-muted);margin-top:4px}
.metric-skeleton{background:linear-gradient(90deg,#f1f5f9 25%,#e2e8f0 50%,#f1f5f9 75%);background-size:200% 100%;animation:shimmer 1.4s infinite;border-radius:var(--ai-radius);height:120px}
@keyframes shimmer{from{background-position:200% 0}to{background-position:-200% 0}}
.insight-section{background:white;border:1px solid var(--ai-border);border-radius:var(--ai-radius);padding:20px;margin-bottom:24px;box-shadow:var(--ai-shadow)}
.insight-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.insight-header h4{margin:0;font-size:15px;font-weight:600}
.insight-output{background:#f8fafc;border-radius:7px;padding:16px;font-size:14px;line-height:1.7;border:1px solid var(--ai-border)}
.insight-loading{color:var(--ai-muted);font-style:italic;animation:pulse 1.5s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
.top-items-section{margin-top:8px}.top-items-section h4{margin:0 0 14px;font-size:15px;font-weight:600}
.ai-table{width:100%;border-collapse:collapse;font-size:14px}
.ai-table th,.ai-table td{padding:10px 14px;text-align:left;border-bottom:1px solid var(--ai-border)}
.ai-table th{background:#f8fafc;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:var(--ai-muted)}
.ai-table tr:hover td{background:#f8fafc}
.search-hero{text-align:center;padding:32px 0 24px}
.search-hero h3{font-size:22px;font-weight:600;margin-bottom:6px}.search-hero p{color:var(--ai-muted);font-size:14px;margin-bottom:20px}
.search-input-row{display:flex;max-width:640px;margin:0 auto 16px;gap:10px}
#search-input{flex:1;border:1.5px solid var(--ai-border);border-radius:var(--ai-radius);padding:11px 16px;font:14px var(--font);transition:border-color .2s,box-shadow .2s}
#search-input:focus{outline:none;border-color:var(--ai-primary);box-shadow:0 0 0 3px rgba(26,86,219,.12)}
.search-examples{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;align-items:center;font-size:13px;color:var(--ai-muted)}
.example-btn{background:white;border:1px solid var(--ai-border);border-radius:20px;padding:5px 12px;font:12px var(--font);cursor:pointer;transition:all .15s}
.example-btn:hover{border-color:var(--ai-primary);color:var(--ai-primary);background:#eff6ff}
.search-results{margin-top:24px}
.results-meta{display:flex;align-items:center;gap:12px;margin-bottom:14px;font-size:13px;flex-wrap:wrap}
.doctype-badge{background:#eff6ff;color:var(--ai-primary);border:1px solid #bfdbfe;border-radius:20px;padding:3px 10px;font:500 12px var(--font)}
.result-count{color:var(--ai-muted)}.ai-explanation{color:var(--ai-text);background:#fefce8;border:1px solid #fde68a;border-radius:6px;padding:4px 10px;font-size:12px}
.results-list{display:flex;flex-direction:column;gap:8px}
.result-row{display:flex;align-items:center;background:white;border:1px solid var(--ai-border);border-radius:var(--ai-radius);padding:13px 18px;text-decoration:none;color:var(--ai-text);font-size:14px;transition:border-color .15s,box-shadow .15s,transform .1s}
.result-row:hover{border-color:var(--ai-primary);box-shadow:0 2px 10px rgba(26,86,219,.1);transform:translateX(3px);color:var(--ai-primary)}
.result-name{font-weight:500;flex:1}.result-modified{color:var(--ai-muted);font-size:12px;margin-right:12px}.result-arrow{color:var(--ai-muted)}
.search-empty{text-align:center;padding:48px;color:var(--ai-muted);font-size:15px}
`;
var style = document.createElement('style');
style.textContent = css;
document.head.appendChild(style);
})();

frappe.pages["erpnext-ai"].on_page_load = function (wrapper) {
  const page = frappe.ui.make_app_page({
    parent: wrapper,
    title: "ERPNext AI Hub",
    single_column: true,
  });
  frappe.erpnext_ai = new ERPNextAIHub(page, wrapper);
};

class ERPNextAIHub {
  constructor(page, wrapper) {
    this.page = page;
    this.wrapper = wrapper;
    this.chat_history = [];
    this.analytics_data = null;
    this._render_shell();
    this._bind_events();
    this._load_analytics();
  }

  _render_shell() {
    $(this.wrapper).find(".layout-main-section").html(`
      <div class="ai-hub">
        <div class="ai-tabs">
          <button class="ai-tab active" data-tab="chat"><span class="tab-icon">💬</span> AI Assistant</button>
          <button class="ai-tab" data-tab="analytics"><span class="tab-icon">📊</span> Data Insights</button>
          <button class="ai-tab" data-tab="search"><span class="tab-icon">🔍</span> Smart Search</button>
        </div>

        <div class="ai-panel active" id="panel-chat">
          <div class="chat-messages" id="chat-messages">
            <div class="chat-welcome">
              <div class="welcome-icon">🤖</div>
              <h3>ERPNext AI Assistant</h3>
              <p>Ask me anything about your business — sales, purchases, inventory, HR, and more.</p>
              <div class="quick-prompts">
                <button class="quick-btn" data-prompt="What were our total sales this month?">📈 Monthly Sales</button>
                <button class="quick-btn" data-prompt="Which customers have outstanding invoices?">💰 Receivables</button>
                <button class="quick-btn" data-prompt="What items are low in stock?">📦 Low Stock</button>
                <button class="quick-btn" data-prompt="Summarize our financial health">🏦 Financial Health</button>
              </div>
            </div>
          </div>
          <div class="chat-input-row">
            <textarea id="chat-input" placeholder="Ask anything about your ERPNext data…" rows="2"></textarea>
            <button id="chat-send" class="ai-btn primary"><span class="btn-text">Send</span><span class="btn-loader hidden">⏳</span></button>
          </div>
          <div class="chat-footer"><button id="chat-clear" class="ai-link-btn">Clear conversation</button></div>
        </div>

        <div class="ai-panel" id="panel-analytics">
          <div class="analytics-header">
            <h3>Business Analytics Snapshot</h3>
            <button id="refresh-analytics" class="ai-btn secondary">🔄 Refresh</button>
          </div>
          <div id="metrics-grid" class="metrics-grid">
            <div class="metric-skeleton"></div><div class="metric-skeleton"></div>
            <div class="metric-skeleton"></div><div class="metric-skeleton"></div>
            <div class="metric-skeleton"></div><div class="metric-skeleton"></div>
          </div>
          <div class="insight-section">
            <div class="insight-header">
              <h4>🧠 AI Interpretation</h4>
              <button id="generate-insights" class="ai-btn primary">Generate Insights</button>
            </div>
            <div id="insight-output" class="insight-output hidden"></div>
          </div>
          <div class="top-items-section hidden" id="top-items-section">
            <h4>🏆 Top Items by Revenue (This Month)</h4>
            <table class="ai-table" id="top-items-table">
              <thead><tr><th>Item</th><th>Qty Sold</th><th>Revenue</th></tr></thead>
              <tbody></tbody>
            </table>
          </div>
        </div>

        <div class="ai-panel" id="panel-search">
          <div class="search-hero">
            <h3>Smart Search</h3>
            <p>Search in plain English — AI will find the right records.</p>
            <div class="search-input-row">
              <input type="text" id="search-input" placeholder="e.g. unpaid invoices from last month…" />
              <button id="search-btn" class="ai-btn primary">Search</button>
            </div>
            <div class="search-examples">
              <span>Try:</span>
              <button class="example-btn" data-q="All overdue customer invoices">Overdue invoices</button>
              <button class="example-btn" data-q="Purchase orders pending delivery">Pending POs</button>
              <button class="example-btn" data-q="Employees joined this year">New employees</button>
              <button class="example-btn" data-q="Items with low stock">Low stock items</button>
            </div>
          </div>
          <div id="search-results" class="search-results hidden">
            <div class="results-meta" id="results-meta"></div>
            <div id="results-list" class="results-list"></div>
          </div>
          <div id="search-empty" class="search-empty hidden"><p>🔍 No records found. Try a different query.</p></div>
        </div>
      </div>
    `);
  }

  _bind_events() {
    const self = this;
    $(".ai-tab").on("click", function () {
      const tab = $(this).data("tab");
      $(".ai-tab").removeClass("active");
      $(".ai-panel").removeClass("active");
      $(this).addClass("active");
      $(`#panel-${tab}`).addClass("active");
    });
    $("#chat-send").on("click", () => this._send_chat());
    $("#chat-input").on("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); this._send_chat(); } });
    $(document).on("click", ".quick-btn", function () { $("#chat-input").val($(this).data("prompt")); self._send_chat(); });
    $("#chat-clear").on("click", () => { this.chat_history = []; $("#chat-messages").html(this._welcome_html()); });
    $("#refresh-analytics").on("click", () => this._load_analytics());
    $("#generate-insights").on("click", () => this._generate_insights());
    $("#search-btn").on("click", () => this._run_search());
    $("#search-input").on("keydown", (e) => { if (e.key === "Enter") this._run_search(); });
    $(document).on("click", ".example-btn", function () { $("#search-input").val($(this).data("q")); self._run_search(); });
  }

  async _send_chat() {
    const input = $("#chat-input");
    const message = input.val().trim();
    if (!message) return;
    input.val("");
    this._append_message("user", message);
    this._set_loading(true, "#chat-send");
    try {
      const reply = await frappe.call({
        method: "erpnext_ai.erpnext_ai.api.main.chat",
        args: { message, history: JSON.stringify(this.chat_history) },
      });
      const text = reply.message;
      this.chat_history.push({ role: "user", content: message });
      this.chat_history.push({ role: "assistant", content: text });
      this._append_message("assistant", text);
    } catch (err) {
      this._append_message("error", "⚠️ Something went wrong. Please check your API key in ERPNext AI Settings.");
    } finally {
      this._set_loading(false, "#chat-send");
    }
  }

  _append_message(role, text) {
    $(".chat-welcome").remove();
    const avatar = role === "user" ? "👤" : role === "error" ? "⚠️" : "🤖";
    const cls = role === "user" ? "user-msg" : role === "error" ? "error-msg" : "ai-msg";
    const bubble = $(`<div class="chat-bubble ${cls}"><span class="bubble-avatar">${avatar}</span><div class="bubble-body">${this._format_text(text)}</div></div>`);
    const container = $("#chat-messages");
    container.append(bubble);
    container.scrollTop(container[0].scrollHeight);
  }

  _format_text(text) {
    return text
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/^#{1,3} (.+)$/gm, "<h4>$1</h4>")
      .replace(/^- (.+)$/gm, "<li>$1</li>")
      .replace(/\n/g, "<br>");
  }

  _welcome_html() {
    return `<div class="chat-welcome"><div class="welcome-icon">🤖</div><h3>ERPNext AI Assistant</h3><p>Ask me anything about your business.</p><div class="quick-prompts"><button class="quick-btn" data-prompt="What were our total sales this month?">📈 Monthly Sales</button><button class="quick-btn" data-prompt="Which customers have outstanding invoices?">💰 Receivables</button><button class="quick-btn" data-prompt="What items are low in stock?">📦 Low Stock</button><button class="quick-btn" data-prompt="Summarize our financial health">🏦 Financial Health</button></div></div>`;
  }

  async _load_analytics() {
    $("#metrics-grid").html(`<div class="metric-skeleton"></div><div class="metric-skeleton"></div><div class="metric-skeleton"></div><div class="metric-skeleton"></div><div class="metric-skeleton"></div><div class="metric-skeleton"></div>`);
    try {
      const r = await frappe.call({ method: "erpnext_ai.erpnext_ai.api.main.get_analytics_snapshot" });
      const d = r.message;
      this.analytics_data = d;
      this._render_metrics(d);
      this._render_top_items(d.top_items || []);
    } catch (e) {
      $("#metrics-grid").html('<p class="text-muted">Could not load analytics.</p>');
    }
  }

  _render_metrics(d) {
    const fmt = (v) => v ? frappe.format(v, { fieldtype: "Currency" }) : "—";
    const num = (v) => v != null ? parseInt(v).toLocaleString() : "0";
    const cards = [
      { label: "Sales This Month", value: fmt(d.sales?.total), sub: `${num(d.sales?.count)} invoices`, icon: "📈", color: "green" },
      { label: "Purchases This Month", value: fmt(d.purchases?.total), sub: `${num(d.purchases?.count)} invoices`, icon: "🛒", color: "blue" },
      { label: "Outstanding Receivables", value: fmt(d.receivables?.total), sub: `${num(d.receivables?.count)} open invoices`, icon: "💰", color: "orange" },
      { label: "Stock Value", value: fmt(d.stock_value?.total), sub: "Across all warehouses", icon: "📦", color: "purple" },
      { label: "Open Purchase Orders", value: fmt(d.open_purchase_orders?.total), sub: `${num(d.open_purchase_orders?.count)} pending`, icon: "📋", color: "teal" },
      { label: "Data As Of", value: frappe.datetime.str_to_user(d.as_of), sub: `Month from ${frappe.datetime.str_to_user(d.month_start)}`, icon: "📅", color: "grey" },
    ];
    $("#metrics-grid").html(cards.map(c => `<div class="metric-card ${c.color}"><div class="metric-icon">${c.icon}</div><div class="metric-value">${c.value}</div><div class="metric-label">${c.label}</div><div class="metric-sub">${c.sub}</div></div>`).join(""));
  }

  _render_top_items(items) {
    if (!items.length) return;
    $("#top-items-table tbody").html(items.map(i => `<tr><td>${frappe.utils.escape_html(i.item_name)}</td><td>${parseFloat(i.qty||0).toFixed(2)}</td><td>${frappe.format(i.amount,{fieldtype:"Currency"})}</td></tr>`).join(""));
    $("#top-items-section").removeClass("hidden");
  }

  async _generate_insights() {
    if (!this.analytics_data) { frappe.msgprint("Please wait for analytics to load first."); return; }
    const btn = $("#generate-insights");
    btn.text("Analyzing…").prop("disabled", true);
    $("#insight-output").removeClass("hidden").html('<div class="insight-loading">🧠 AI is analyzing your data…</div>');
    try {
      const r = await frappe.call({ method: "erpnext_ai.erpnext_ai.api.main.analyze_data", args: { context: JSON.stringify(this.analytics_data, null, 2) } });
      $("#insight-output").html(`<div class="insight-text">${this._format_text(r.message)}</div>`);
    } catch (e) {
      $("#insight-output").html('<p class="text-danger">Could not generate insights.</p>');
    } finally {
      btn.text("Generate Insights").prop("disabled", false);
    }
  }

  async _run_search() {
    const query = $("#search-input").val().trim();
    if (!query) return;
    $("#search-results, #search-empty").addClass("hidden");
    this._set_loading(true, "#search-btn");
    try {
      const r = await frappe.call({ method: "erpnext_ai.erpnext_ai.api.main.smart_search", args: { query } });
      const d = r.message;
      if (!d.results || d.results.length === 0) { $("#search-empty").removeClass("hidden"); return; }
      $("#results-meta").html(`<span class="doctype-badge">${d.doctype}</span><span class="result-count">${d.total} record(s) found</span><span class="ai-explanation">💡 ${frappe.utils.escape_html(d.explanation)}</span>`);
      $("#results-list").html(d.results.map(rec => `<a class="result-row" href="${frappe.utils.get_form_link(d.doctype, rec.name)}" target="_blank"><span class="result-name">${frappe.utils.escape_html(rec.name)}</span><span class="result-modified">${frappe.datetime.str_to_user(rec.modified)}</span><span class="result-arrow">→</span></a>`).join(""));
      $("#search-results").removeClass("hidden");
    } catch (e) {
      frappe.msgprint("Search failed. Please try again.");
    } finally {
      this._set_loading(false, "#search-btn");
    }
  }

  _set_loading(on, sel) {
    const btn = $(sel);
    btn.prop("disabled", on);
    btn.find(".btn-text").toggleClass("hidden", on);
    btn.find(".btn-loader").toggleClass("hidden", !on);
  }
}
