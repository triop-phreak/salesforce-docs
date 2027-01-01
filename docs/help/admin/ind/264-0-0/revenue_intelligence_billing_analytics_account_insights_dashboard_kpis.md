---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7141ad9d184e773eb5826cfc0587fce0117430eaa2b845b768b5cea7f2bbc590
title: Key Performance Indicators in Account Insights Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_intelligence_billing_analytics_account_insights_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_intelligence_billing_analytics_account_insights_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6130696547b464c65121daa511e8fc2d31abeefd8cb34934d4e26f263c6266c
description: Learn the definitions and calculations of key metrics in the Account Insights dashboard.
products:
  - Revenue Cloud
release: "264"
---
# Key Performance Indicators in Account Insights Dashboard

Learn the definitions and calculations of key metrics in the Account Insights dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions of <span>Revenue Cloud</span></td></tr></tbody></table>

  
| Metric | description | calculation |
| --- | --- | --- |
| Outstanding Invoice | The total amount owed by a customer across all invoices. | Sum of all unpaid invoice amounts. |
| Unapplied Credits | The total amount of credit available to the customer. | Sum of unapplied credits across the account. |
| Unapplied Payments | The total amount of payment that hasn't been used by the customer. | Sum of unapplied payments. |
| Account Balance | The net balance for the customer account, combining invoices and payments. | Outstanding Balance - Available Payments and Credits. |
| Unpaid Invoices | The number of invoices that have not been paid by the customer. | Count of invoices with overdue status. |
| Overdue Invoices | The number of invoices that are overdue for payment. | Count of invoices where the due date is past and payment is pending. |
| Average Invoice Age | The average age of unpaid invoices. | (Sum of days overdue for all unpaid invoices) / total number of unpaid invoices. |