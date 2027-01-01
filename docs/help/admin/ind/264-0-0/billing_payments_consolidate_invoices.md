---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c55213b04fbe9211608605c5c34a13d1a18b024a71831bab47f5ebb61de76d0
title: Group Multiple Invoices into a Single Payment Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_payments_consolidate_invoices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_payments_consolidate_invoices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c04aa61934de0a14716c9ad8a74077b03fc9868c240a98ec5771f5630f9d4589
description: Reduce payment gateway calls and gateway transaction fees by combining multiple invoices of an account into a single payment request. When you post invoices for an account, Billing automatically consolidates qualifying invoices into one payment schedule and one payment schedule item.
products:
  - Revenue Cloud
release: "264"
---
# Group Multiple Invoices into a Single Payment Request

Reduce payment gateway calls and gateway transaction fees by combining multiple invoices of an account into a single payment request. When you post invoices for an account, Billing automatically consolidates qualifying invoices into one payment schedule and one payment schedule item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Revenue Cloud</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Salesforce Payments feature is available with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Billing license</a>, with a cost per transaction model for both native and Bring Your Own payment gateways. Contact your Salesforce account executive for more information.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">If you purchased the <span>Revenue Cloud</span> Billing license on or before July 2025, contact your Salesforce account executive to add the Salesforce Payments feature to your existing license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27319e91">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27319e91 ">To generate a consolidated payment schedule and payment schedule item for
            multiple invoices on an account:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27319e91 ">
            <p>Payment Admin permission set</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Payment Operations User permission set</p>
          </td>

        </tr>
      </tbody>
    </table>

## How Invoice Grouping Works

When you turn on Create Payment Schedules and Payment Schedule Items on the Billing Settings page, Billing automatically creates a single payment schedule and payment schedule item for each posted invoice associated with an account. You can also generate a consolidated payment schedule and payment schedule item for invoices that match the grouping criteria.

- Invoices with the same currency and payment method
- Invoices with payment due dates that fall within the predefined due date window

Before you generate a consolidated payment schedule and payment schedule item for a set of invoices for an account, update the default payment schedule treatment for these values.

- **Grouping Source:** Indicates whether to generate payment schedules and payment schedule items per invoice or per account. To group invoices by account, set the grouping source as Account. The default grouping source is Invoice, which creates one payment schedule and payment schedule item per posted invoice.
    
    When you set the grouping source to Account, Billing records the payment schedule in the Payment Schedule field on the invoice, even when payment of only one invoice is processed for a payment schedule item.
- **Due Date Window:** Specifies the time frame in days based on which the account’s invoices are grouped. All invoices with payment due dates that fall within the due date window are considered for grouping. The payment due date is calculated by adding the period on the payment term item of the associated billing schedule group to the date when the invoice is posted. For example, if an invoice is posted on March 5 and the period is 20, then the payment due date is March 25. For more information, see [Create Payment Terms](https://help.salesforce.com/s/articleView?id=ind.billing_payment_terms.htm&release=264.0.0&type=5 "Negotiate and define payment terms to set a due date for payments and collect payments in a timely manner. You can anticipate or enforce the date by when payments for outstanding invoices must be paid.").

Now, when you generate invoices for the account by using the payment batch run, Billing creates a single, consolidated payment schedule and payment schedule item for all of the account’s invoices whose payment due dates fall within the due date window. Billing also populates these fields for the grouped invoices.

- The total amount in the Payment Schedule record is the sum of all invoices in the group.
- The target payment processing date in the Payment Schedule Item record is the earliest due date among the grouped invoices.

For any invoices whose payment due dates don’t fall within the due date window, Billing generates separate payment schedule and payment schedule items.

- **[Generate a Single Payment Schedule for Multiple Invoices of an Account](https://help.salesforce.com/s/articleView?id=ind.billing_generate_single_payment_schedule.htm&release=264.0.0&type=5)**  
    To consolidate payment schedules for an account’s invoices, configure the payment schedule treatment, set the grouping source as Account, and add a due date window.
- **[Example: Generate Single Payment Schedule and Payment Schedule Item for Multiple Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_payments_consolidate_invoices_example.htm&release=264.0.0&type=5)**  
    Let’s consider an example of the Acme account with an associated billing schedule group and payment term.