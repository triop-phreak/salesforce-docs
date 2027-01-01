---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2281dbba638fa1c9a79557d58bde6549db688c5ddfeb893fac7848559a825f92
title: Issue Refunds and Settle Balances
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_refunds_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_refunds_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef30d128eb03bc50378d7cf9cd892871ce24bb816a35b9e27c9d84dcba0901c3
description: A refund returns an amount that a customer no longer owes, such as an overpayment or an available credit balance. Billing issues a refund either automatically, after you cancel or reduce a subscription, or on demand, when you want to settle a customer’s available credit balance by using a credit memo.
products:
  - Revenue Cloud
release: "264"
---
# Issue Refunds and Settle Balances

A refund returns an amount that a customer no longer owes, such as an overpayment or an available credit balance. Billing issues a refund either automatically, after you cancel or reduce a subscription, or on demand, when you want to settle a customer’s available credit balance by using a credit memo.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

## Types of Refunds

Billing supports two types of refunds—referenced refunds and unreferenced (or non-referenced) refunds. They differ by whether the refund references an original payment, how and when the refund is issued, and which payment method receives the funds.

  
|   | Referenced refund | Unreferenced refund |
| --- | --- | --- |
| How the refund is issued | Automatically | Manually |
| When the refund is issued | When you cancel or reduce a subscription | When you settle an available credit balance back to the customer’s account. |
| Refund issued via | The original payment method used on the settled invoice. | A saved payment method resolved from the API request, the credit memo, or the billing account. |
| Applied to | The credit memo that the subscription change creates. | A credit memo or a credit memo line. |
| Requirements | The original payment is associated with a payment gateway. | The account has an available credit balance and uses a supported third-party payment gateway. |

## How Billing Processes Referenced Refunds

When you cancel or reduce a subscription, Billing calculates the refund amount and generates a credit memo to settle the resulting negative invoice. Billing then automatically issues the refund against the original payment method. Billing can initiate a referenced refund only when the original payment is associated with a payment gateway.

To issue referenced refunds, turn on Issue Refunds and Settle Balances on the Billing Settings page. For more information, see [Initiate Automated Refunds on Negative and Canceled Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_refund_orchestration.htm&release=264.0.0&type=5 "During subscription changes such as a quantity reduction or cancellation, Billing generates a negative invoice which then gets converted to a credit memo. This action triggers the automated refund process, where Billing automatically initiates the refund to the original payment method.").

## How Billing Processes Unreferenced Refunds

Customers build up credit balances from overpayments, adjustments, or canceled orders that have no payment to reference. An unreferenced refund returns an available credit balance against a credit memo instead of refunding back against the original payment. Accounts receivable and collections teams can issue an unreferenced refund against a credit memo or a credit memo line, and Billing automatically reduces the outstanding credit balance.

Billing pays the refund to a saved payment method through a supported third-party gateway. Teams also use unreferenced refunds to resolve billing disputes and overpayment claims by converting credit memo balances into refunds.

To learn how Billing applies and pays unreferenced refunds, see [Refund Available Credit Balances to Customer Accounts](https://help.salesforce.com/s/articleView?id=ind.billing_unreferenced_refunds.htm&release=264.0.0&type=5 "Refund a customer’s available credit balance against a credit memo or credit memo line without referencing an original payment."). To issue an unreferenced refund, see [Issue an Unreferenced Refund Against a Credit Memo](https://help.salesforce.com/s/articleView?id=ind.billing_issue_unreferenced_refund.htm&release=264.0.0&type=5 "Return an available credit balance to a customer by issuing a refund against a credit memo, paid to a saved payment method on a third-party gateway.").

- **[Initiate Automated Refunds on Negative and Canceled Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_refund_orchestration.htm&release=264.0.0&type=5)**  
    During subscription changes such as a quantity reduction or cancellation, Billing generates a negative invoice which then gets converted to a credit memo. This action triggers the automated refund process, where Billing automatically initiates the refund to the original payment method.
- **[Refund Available Credit Balances to Customer Accounts](https://help.salesforce.com/s/articleView?id=ind.billing_unreferenced_refunds.htm&release=264.0.0&type=5)**  
    Refund a customer’s available credit balance against a credit memo or credit memo line without referencing an original payment.
- **[Unapply a Refund Line Payment](https://help.salesforce.com/s/articleView?id=ind.billing_unapply_refund_line.htm&release=264.0.0&type=5)**  
    Unapply a refund line payment applied to the wrong payment or for the wrong amount, and then restore the refund and payment balances. To unapply, create a refund line payment of type Unapplied that's linked to the original application.