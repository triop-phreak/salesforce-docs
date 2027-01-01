---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbe9950aae5fba76680ae92a2094728c29dd952dc6862b948be8b9d8056aa277
title: Payment Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_setup_payment_term.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_setup_payment_term.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b24544035ea09c175367ad7a01f306958c2fa23123a8536c7b6ac3ef2a990d57
description: A Payment Term defines the period of time a customer has to pay an invoice. It determines the invoice due date and is calculated based on the configuration of the Payment Term and its related Payment Term Items. Payment Terms help standardize how due dates are calculated across invoices and billing scenarios.
products:
  - Insurance
release: "264"
---
# Payment Term

A Payment Term defines the period of time a customer has to pay an invoice. It determines the invoice due date and is calculated based on the configuration of the Payment Term and its related Payment Term Items. Payment Terms help standardize how due dates are calculated across invoices and billing scenarios.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

A Payment Term becomes effective only after at least one related Payment Term Item is created, as the Payment Term Item contains the logic used to calculate the due date.

Payment Term Items control how the invoice due date is derived. When calculating the due date by adding a duration directly to the invoice date, select Period-Based as the Payment Timeframe. When calculating the due date by first deriving the last day of the month in which the invoice date falls and then adding a duration, select Derive End of Month and Add Period as the Payment Timeframe. This option is useful for scenarios where invoice due dates must align with month-end.

You can also define a default Payment Term for the organization. When a default Payment Term is set, it’s automatically used to calculate invoice due dates even if a Payment Term isn’t explicitly specified while configuring billing information for a policy.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example :

To configure a payment term where invoices are due 30 days after the invoice date, create a Payment Term (for example, Net 30) and add a related Payment Term Item with **Period-Based** as the payment timeframe, period set to **30**, and period unit set to **Days**. Alternatively, if you want invoice due dates to always fall on the last day of the month, select **Derive End of Month and Add Period** as the payment timeframe and set the period to **0**.