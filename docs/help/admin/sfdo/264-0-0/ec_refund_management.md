---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b04610c7bbe18019c7193cefadb09f691ed8754e10c980ef0ce89de791656cc5
title: Refund Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_refund_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_refund_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2adc3e0ef829e4e9a0050bc4c80c069b7f96cb2ac46b8ddbb6433c642b7b405a
description: Automate the end-to-end refund process for student financial accounts. When your students drop courses or reduce orders, Student Financials automatically identifies original invoices, settles credit memos against outstanding balances, and initiates payment refunds. Your students receive timely, accurate disbursements, and you maintain a complete audit trail for compliance.
products:
  - Education
release: "264"
---
# Refund Management

Automate the end-to-end refund process for student financial accounts. When your students drop courses or reduce orders, Student Financials automatically identifies original invoices, settles credit memos against outstanding balances, and initiates payment refunds. Your students receive timely, accurate disbursements, and you maintain a complete audit trail for compliance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;language=en_US&amp;type=5#revenue_licenses_areas_and_features__billing_features_by_license" target="_blank">Revenue Cloud Advanced, and the Revenue Cloud Billing licenses</a>.</td></tr></tbody></table>

- **[Set Up Refund Management](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_refund_management.htm&release=264.0.0&type=5)**  
    To automate the billing process and keep detailed records of your transactions, configure billing.
- **[Link a Canceled Order to the Original Order](https://help.salesforce.com/s/articleView?id=sfdo.ec_link_canceled_order_original_order.htm&release=264.0.0&type=5)**  
    Use the Link Canceled Order to Original Order invocable action in a flow to connect a canceled order with its original order.
- **[Issue Refunds](https://help.salesforce.com/s/articleView?id=sfdo.ec_issue_refunds.htm&release=264.0.0&type=5)**  
    Automate student refunds when they drop courses, plan adjustments, or fees are reduced. Calculate the overpayment, post a credit memo against the original invoice, and automatically return the funds to the student’s original gateway payment method while maintaining a clear audit trail in the credit memo record.