---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3648cf67cd5938f1a6d2e77c9278d49476cc379072db46b5905c804f71c1182
title: Invoices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_billing_analytics_invoices_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_billing_analytics_invoices_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d907cdbccba04026f46290773b43ac644ca3a4486663aba020b64095a9c210b2
description: Use the Invoices dashboard to track invoice health and performance metrics, including invoice statuses, disputes, failures, and credit memos. This dashboard helps billing teams assess the efficiency of invoice creation and settlement processes, identify bottlenecks, and take timely action to ensure smooth billing operations.
products:
  - Revenue Cloud
release: "264"
---
# Invoices

Use the Invoices dashboard to track invoice health and performance metrics, including invoice statuses, disputes, failures, and credit memos. This dashboard helps billing teams assess the efficiency of invoice creation and settlement processes, identify bottlenecks, and take timely action to ensure smooth billing operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

Filter the data in this dashboard by region, account, product, and time period for a personalized and focused view.

- The Invoice Health Overview section displays key metrics such as the number of settled invoices, generated invoice count, failed invoice runs, draft invoices, failed invoices, and revenue transaction error logs. These metrics help teams monitor the overall health of the invoicing process.
- Invoice Health section provides insights into pending invoices and their reasons, invoice failure rate, average invoice age, and tax generation failure count. This section helps identify processing delays and operational inefficiencies.
- Invoice Pipeline chart visualizes invoice progression across various stages such as cancelled, draft, in progress, and error. This helps users understand invoice flow and detect issues early in the billing cycle.
- Aging chart shows the aging of invoices by overdue amount and time, helping teams categorize invoices as on track, at risk, or critical. Filters allow users to refine the view based on invoice age and overdue status.
- Invoice Failure Reasons chart categorizing invoice failures by reason and RTEL (Revenue Transaction Error Log) category, helping users pinpoint root causes and reduce recurring issues.
- Credit Memo Status chart shows the count of credit memos by status, providing visibility into open and closed credit-related activities.
- Invoice Details table lists individual invoice records with details such as invoice ID, run date, invoice and settlement status, days open, days overdue, and aging category. This table supports detailed tracking and follow-up.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A Billing Manager can use the Invoices Dashboard to monitor the number of invoices generated, identify any failures, and take action on any disputes or draft invoices, ensuring smoother billing cycles.

- **[Key Performance Indicators in Invoices Dashboard](https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_billing_analytics_invoices_dashboard_kpis.htm&release=264.0.0&type=5)**  
    Learn the definitions and calculations of key metrics in the Invoices dashboard.