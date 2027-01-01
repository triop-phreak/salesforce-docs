---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eefc03fd51d433c8335ab28766667a6ccbf56e8c595b655cd4e00b366b9a73b0
title: Payment Schedules and Payment Schedule Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_payment_schedules_and_payment_schedule_items_auto_manual.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_payment_schedules_and_payment_schedule_items_auto_manual.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3008dcd6e8719a4f8a00f777bf8103d857a5ade90f6c9eb5ae7505d289efb335
description: Payment schedules contain information about a set of payments that a customer wants to pay at different times for a certain record. A payment schedule contains one or more payment schedule items, where each item represents one payment to be processed.
products:
  - Revenue Cloud
release: "264"
---
# Payment Schedules and Payment Schedule Items

Payment schedules contain information about a set of payments that a customer wants to pay at different times for a certain record. A payment schedule contains one or more payment schedule items, where each item represents one payment to be processed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Revenue Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To integrate a native payment gateway, you have two options. Use Salesforce Payments, which runs on Stripe and is available with the <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a> on a cost-per-transaction basis. Or, connect your own Adyen account, contracted directly with Adyen.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

- **[Automatic Creation of Payment Schedules and Payment Schedule Items](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payment_schedules_and_payment_schedule_items_enable.htm&release=264.0.0&type=5)**  
    Automate the creation of payment schedules and payment schedule items so that they are ready to be processed.
- **[Manually Create Payment Schedules and Payment Schedule Items](https://help.salesforce.com/s/articleView?id=ind.billing_payment_schedules_and_payment_schedule_items.htm&release=264.0.0&type=5)**  
    Instead of automatically creating payment schedules and payment schedule items, you can create them manually.
- **[Group Multiple Invoices into a Single Payment Request](https://help.salesforce.com/s/articleView?id=ind.billing_payments_consolidate_invoices.htm&release=264.0.0&type=5)**  
    Reduce payment gateway calls and gateway transaction fees by combining multiple invoices of an account into a single payment request. When you post invoices for an account, Billing automatically consolidates qualifying invoices into one payment schedule and one payment schedule item.