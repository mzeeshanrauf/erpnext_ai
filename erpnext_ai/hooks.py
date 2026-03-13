app_name = "erpnext_ai"
app_title = "ERPNext AI"
app_publisher = "Your Company"
app_description = "AI-powered Chat Assistant, Data Analytics, and Smart Search for ERPNext"
app_email = "admin@yourcompany.com"
app_license = "MIT"
app_version = "1.0.0"

scheduler_events = {
    "daily": [
        "erpnext_ai.erpnext_ai.api.analytics.refresh_cache",
    ]
}
