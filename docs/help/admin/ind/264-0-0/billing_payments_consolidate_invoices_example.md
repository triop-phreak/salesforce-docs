---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03845f8802d9029d0665e850f4c92530f79d334e41763dd3180e647cb9923537
title: "Example: Generate Single Payment Schedule and Payment Schedule Item for Multiple Invoices"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_payments_consolidate_invoices_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_payments_consolidate_invoices_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3f05c72ca858ca2e1d72df8a164af891234758fdbd2722a592434146407d681
description: Let’s consider an example of the Acme account with an associated billing schedule group and payment term.
products:
  - Revenue Cloud
release: "264"
---
# Example: Generate Single Payment Schedule and Payment Schedule Item for Multiple Invoices

Let’s consider an example of the Acme account with an associated billing schedule group and payment term.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Revenue Cloud</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Salesforce Payments feature is available with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Billing license</a>, with a cost per transaction model for both native and Bring Your Own payment gateways. Contact your Salesforce account executive for more information.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">If you purchased the <span>Revenue Cloud</span> Billing license on or before July 2025, contact your Salesforce account executive to add the Salesforce Payments feature to your existing license.</td></tr></tbody></table>

Before you generate invoices for the account:

The billing schedules use a common currency and payment method, with payment term periods outlined in the table.

      
| BILLING SCHEDULE | BILLED AMOUNT | PAYMENT TERM PERIOD (IN DAYS) | INVOICE | INVOICE AMOUNT | PAYMENT DUE DATE ON INVOICE | INCLUDED IN CONSOLIDATED PAYMENT REQUEST |
| --- | --- | --- | --- | --- | --- | --- |
| A | $500 | 5 | Invoice A | $500 | April 6 | Yes |
| B | $100 | 20 | Invoice B | $100 | April 21 | Yes |
| C | $400 | 40 | Invoice C | $400 | May 10 | No |

- Make sure to turn on Create Payment Schedules and Payment Schedule Items on the Billing Settings page.
- Update the default payment schedule treatment to set the grouping source as Account and due date window to 30.

Now, when you generate invoices for the account on April 1 in Posted status:

- Billing generates three invoices: Invoice A, Invoice B, and Invoice C.
- Billing sorts the invoices in an ascending order. Starting with the invoice having the earliest due date, Billing groups all invoices within the defined due date window. In the example, Invoice A and Invoice B are grouped together.
- Billing creates a single Payment Schedule and Payment Schedule Item record for both Invoice A and Invoice B because they meet the grouping criteria for matching account, payment method, and currency, and they have payment due dates that fall within the due date window of 30 days.
- The total requested amount on the Payment Schedule record is $600, which is equal to the sum of Invoice A ($500) and Invoice B ($100).
- The target payment processing date on the Payment Schedule Item record is April 6, which is the earlier date among Invoice A and Invoice B.
- Billing also generates a separate payment schedule and payment schedule item for Invoice C with a total requested amount of $400 and a target payment processing date of May 10.