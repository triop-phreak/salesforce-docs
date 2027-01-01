---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8be15355a7ebc26986da294809be75096a4d19c02fc73ddf35990fc74db3dbe
title: Process Payments Using Payment Schedules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_process_payments_with_payment_schedules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_process_payments_with_payment_schedules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3d4b08e2a1ed585cfda91f00c00cb886ede4176667d7d34b369849f14f3b635
description: Collect payments and apply them to invoices using scheduled payment runs.
products:
  - Insurance
release: "264"
---
# Process Payments Using Payment Schedules

Collect payments and apply them to invoices using scheduled payment runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

Payments are processed through Payment Schedules and Payment Schedule Items, which together define how and when invoice balances are collected. You must add a saved payment method to collect payments for invoices.

When an invoice is posted, the system can automatically create a Payment Schedule that represents the payment request for that invoice. Each Payment Schedule contains one or more Payment Schedule Items, which represent individual payment amounts and target processing dates.

Only Payment Schedule Items that meet both conditions are eligible for processing:

- The Payment Schedule status is Open
- The Payment Schedule Item status is Ready for Processing

Payments are executed using the Payment Scheduler, which processes eligible Payment Schedule Items and creates Payment records. Each successful payment:

- Debits the associated saved payment method
- Creates a Payment record
- Applies the payment to the invoice or invoice lines, based on the configured payment application level

After payment processing:

- Payment Schedule Items move to Applied
- Payment Schedules move to Completed
- Invoice balances are reduced accordingly

Payment processing relies on posted invoices, active payment schedules, and valid saved payment methods. These records together ensure accurate settlement and reconciliation of invoice balances.

#### See Also

- [Process Payments and Issue Refunds in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_payments.htm&type=5&language=en_US)