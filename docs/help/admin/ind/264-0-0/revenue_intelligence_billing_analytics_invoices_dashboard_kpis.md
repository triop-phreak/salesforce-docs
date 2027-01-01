---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56c74076541f3ac8c70a4500a785907902d3b5e3d12d67cb07f95c05c309d852
title: Key Performance Indicators in Invoices Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_billing_analytics_invoices_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_billing_analytics_invoices_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02a10d866942c780f8cb866f4f39d0d4e5e938e7e3382e95b16ef49cd3aed601
description: Learn the definitions and calculations of key metrics in the Invoices dashboard.
products:
  - Revenue Cloud
release: "264"
---
# Key Performance Indicators in Invoices Dashboard

Learn the definitions and calculations of key metrics in the Invoices dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

  
| Metric | description | calculation |
| --- | --- | --- |
| Invoices Settled | Measures the number of invoices that have been paid or closed. | Count of settled invoices. |
| Invoices Generated | The number of invoices generated during a billing cycle. | Count of all invoices issued. |
| Failed Invoices | The number of invoices that failed due to system errors or other issues. | Count of invoices that failed. |
| Disputes | The number of invoices that have been disputed by customers. | Count of disputed invoices. |
| Failed Invoice Run | Tracks the number of failed invoice runs in the system. | Count of failed invoice batches. |
| Average Invoice Age | The average number of days that invoices have been outstanding. | (Sum of days outstanding for all invoices) / total number of invoices. |
| Invoice Failure Rate | The percentage of invoices that failed in the system. | (Failed invoices / Total invoices) x 100 |