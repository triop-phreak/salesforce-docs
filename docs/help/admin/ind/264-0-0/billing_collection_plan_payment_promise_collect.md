---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b14c2f43da17a1c7d56c74c078d300d4eb00d2dd5cffe7f7ffa990e4a20a9ca
title: Collect Payment Promises for a Collection Plan Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_collection_plan_payment_promise_collect.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_collection_plan_payment_promise_collect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ed25bac84f1a55c5da579744726337e2d105e435312ca8a252bb1f107875547
description: Record your customer's payment promises, and create payment schedules and payment schedule items for collection plan items. Collections reps can secure payments for the outstanding balance of the invoice related to the collection plan item.
products:
  - Revenue Cloud
release: "264"
---
# Collect Payment Promises for a Collection Plan Item

Record your customer's payment promises, and create payment schedules and payment schedule items for collection plan items. Collections reps can secure payments for the outstanding balance of the invoice related to the collection plan item.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34521e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34521e73 ">To collect payment promises:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34521e73 ">Billing Collections and Recovery Specialist permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34521e73 ">To use dataraptors, integration procedures, and flexcards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34521e73 ">Omnistudio User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34521e73 ">To create and view payment schedules and payment schedule items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34521e73 ">
              <p>Payment Operations permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Payment Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

When you click New Payment Promise on the Collect Payment Promises tab of a Collection Plan record, the Create Billing Promise to Pay flow is run. To use a customized version of this flow, [save it as a new flow, make your changes, and then save and activate it](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US).

1. Open the Collection Plan record that's related to the collection plan item for the invoice that you want to collect payment promises for.
2. From the Collect Payment Promises tab, click **New Payment Promise**.
    
    The Create Billing Promise to Pay flow is run to display collection plan items that are related to the collection plan. The invoice balance value of the collection plan items is the same as the actual invoice balance value, but the currency is shown in the user's currency. To avoid confusion, change the user currency in your Salesforce org.
3. Select a collection plan item for which you want to create a payment schedule and payment schedule items.
4. Click **Next**.
    
    A list of existing payment schedules that are related to the invoice of the selected collection plan item appear.
5. Enter the payment promise details.
    1. Select the number of partial payments in which the customer wants to repay the overdue amount.
        
        You can select up to three partial payments.
    2. If the customer wants to make a single payment, in the First Part Payment Amount field, enter the total payment amount, and select a payment date.
    3. If the customer wants to make multiple partial payments, enter the part payment amounts and select the corresponding payment date for each partial payment.
        
        The sum of all the partial payments can be equal to or less than the invoice balance.
    4. Select a saved payment method, click **Next**, and then click **Finish**.

The payment schedule and payment schedule items that are created for the selected collection plan item appear in the Collect Payment Promises tab. A payment batch run processes payment schedule items and applies the corresponding payments to invoices. See [Payment Batch Run Overview](https://help.salesforce.com/s/articleView?id=ind.billing_payment_batch_run_overview.htm&release=264.0.0&type=5 "At the start time of the payment scheduler, payment batch runs start processing payment schedule items based on the defined criteria.")

Instead of automatically creating payment schedules and payment schedule items for collection plan items, you can [create them manually](https://help.salesforce.com/s/articleView?id=ind.billing_payment_schedules_and_payment_schedule_items.htm&release=264.0.0&type=5 "Instead of automatically creating payment schedules and payment schedule items, you can create them manually."). When you manually create them, the currency ISO code of the collection plan item is used as the payment schedule's currency ISO code regardless of the currency ISO code that you choose on the New Payment Schedule page.