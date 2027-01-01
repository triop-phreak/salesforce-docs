---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ed786cd20d8811243f32b1b64c6a817291861c416b00964c3a5967d7fc4d89c
title: About Credit Memos
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_credit_memos_explain.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_credit_memos_explain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5067cc84e8f44767ae0628941a695f0d45129f08d0ed420796837540fdcc6094
description: A credit memo is a document issued by a seller to a buyer to acknowledge a reduction in the amount owed by the customer.
products:
  - Revenue Cloud
release: "264"
---
# About Credit Memos

A credit memo is a document issued by a seller to a buyer to acknowledge a reduction in the amount owed by the customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## When are Credit Memos Issued?

Credit memos are issued in various scenarios where a seller needs to reduce the amount a buyer owes. These situations often arise due to:

Billing Errors

If a seller mistakenly overcharged a customer or billed them inaccurately, a credit memo is used to adjust the charges and correct the error promptly.

Product Returns and Allowances

When customers return items due to defects, damages, or dissatisfaction, or because they don’t meet specifications, credit memos are issued to either refund the purchase amount or provide store credit.

Pricing Discrepancies and Discounts

Credit memos address situations where incorrect prices were charged or when a discount was not properly applied to an invoice. They can also be used for volume discounts or promotional rebates agreed upon after the initial sale.

Cancellation of Services or Orders

If services are canceled or not fully delivered, or an order is canceled before it's delivered, a credit memo adjusts the amount owed or refunds the customer.

Overpayment

In cases where a buyer overpays an invoice, the seller can issue a credit memo for the excess amount.

## Business Use Case: Issuing a Credit Memo for Damaged Goods

Imagine a customer, TechSolutions Inc., purchased 10 units of a specific server model from Global Electronics Ltd. for a total of $10,000. Upon delivery, TechSolutions Inc. discovered that 2 of the 10 servers were damaged during transit.

In this scenario, Global Electronics Ltd. would issue a credit memo to TechSolutions Inc. to account for the damaged goods. The credit memo would contain the total credit amount for these items (2 units x $1,000/unit = $2,000) and have two credit memo lines for the two damaged servers.

Here's the accounting impact:

- For Global Electronics Ltd. (Seller): Their accounts receivable would decrease by $2,000, as they no longer expect to receive payment for the damaged servers. Their revenue would also decrease by $2,000, reflecting the reversal of previously recognized revenue. Additionally, their inventory records would be adjusted to account for the damaged goods.
- For TechSolutions Inc. (Buyer): Their accounts payable would decrease by $2,000, as they now owe $2,000 less to Global Electronics Ltd. This positively impacts their cash flow by reducing their outstanding payables.

This credit memo ensures that both Global Electronics Ltd. and TechSolutions Inc. have accurate financial records reflecting the adjusted transaction, maintaining transparency and a good business relationship.