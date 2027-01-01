---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfb2668604695e97593a7e53a0dbfb4deb7e72746df7226f325bf97a71802750
title: Manually Create Payment Schedules and Payment Schedule Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_payment_schedules_and_payment_schedule_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_payment_schedules_and_payment_schedule_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 225707285f8cc2e6baf232c275be9c629a0786e5bf3af485081983a1a6589ed0
description: Instead of automatically creating payment schedules and payment schedule items, you can create them manually.
products:
  - Revenue Cloud
release: "264"
---
# Manually Create Payment Schedules and Payment Schedule Items

Instead of automatically creating payment schedules and payment schedule items, you can create them manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Revenue Cloud</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Salesforce Payments feature is available with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Billing license</a>, with a cost per transaction model for both native and Bring Your Own payment gateways. Contact your Salesforce account executive for more information.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">If you purchased the <span>Revenue Cloud</span> Billing license on or before July 2025, contact your Salesforce account executive to add the Salesforce Payments feature to your existing license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d248121e96">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d248121e96 ">To create payment schedules and payment schedule items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d248121e96 ">Payment Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Manually Create Payment Schedules

Instead of automatically creating payment schedules, you can create them manually to store the details that are used to process payments for a particular record.

1. From the App Launcher, find and select **Payment Schedules**.
2. Click **New**.
3. Select the reference entity and reference record that you want to process payments for.
4. Select a status for the payment schedule.
    
    - If you want to configure the payment schedule further, select **Draft**.
    - If the payment schedule is ready to be processed by a payment batch run, select **Open**.
    
    If a payment batch run successfully processes the payment schedule, the status changes to Completed. If a payment batch run fails to process the payment schedule, the status changes to Canceled.
5. Select a saved payment method as the default payment method for the payment schedule.
    
    The saved payment method is used to collect payments for all the payment schedule items that are related to the payment schedule.
    
    You can’t specify a card payment method as the default payment method in Salesforce orgs with the Revenue Cloud Billing license.
6. Enter any additional details about the payment schedule as comments.
7. Enter the total amount that you want the payment schedule to process as a payment for the reference record.
8. Save your work.

The Payment Schedule record that’s created has the account that’s related to the reference record as the payment account.

After you create a Payment Schedule record, [create payment schedule items](https://help.salesforce.com/s/articleView?id=ind.billing_payment_schedules_and_payment_schedule_items.htm&release=264.0.0&type=5 "Instead of automatically creating payment schedules and payment schedule items, you can create them manually.") for that record.

## Manually Create Payment Schedule Items

Instead of automatically creating payment schedule items, you can create them manually. A payment schedule item represents information about a single payment to be processed for a record and can have different payment configuration values, such as payment methods, payment dates, and payment amounts.

Create one or more payment schedule items for a payment schedule based on whether you want to process payments for a record in a single or multiple installments.

1. From the App Launcher, find and select **Payment Schedules**.
2. Open the Payment Schedule record that you want to create payment schedule items for, and go to the **Related** tab.
3. On the Payment Schedule Items related list, click **New**.
4. Select a status for the payment schedule item.
    - If you want to configure the payment schedule item further, select **Draft**.
    - If the payment schedule item is ready to be processed by a payment batch run, select **Ready for Processing**.
    - When a payment batch run picks up the payment schedule item for processing, the status changes to Processing.
    - When a payment batch run completes collecting the amount of the payment schedule by using the merchant account, the status changes to Processed.
    - When a payment batch run applies the payment schedule item to an invoice or invoice line, the status changes to Applied.
    - When a payment batch run fails to process the payment schedule, the status changes to Failed.
    - When a payment batch run fails to apply the payment schedule item to an invoice or invoice line, the status changes to Apply Failed.
    - When the balance of the corresponding invoice is less than that of the payment schedule line, the processing of the payment schedule line fails and the status changes to Canceled.
5. If you haven’t selected a default payment method for the payment schedule, select a saved payment method as the default payment method.
    
    If you’ve specified a saved payment method for the Payment Schedule record, the Payment Schedule Item record has the same value.
    
    You can’t specify a card payment method as the default payment method in Salesforce orgs with the Revenue Cloud Billing license.
6. To group all the payment schedule items that you want to process together, select a payment run matching value.
    
    When you schedule payment batch runs, you can select a payment run matching value to process all the payment schedule items with the same value.
7. Select the date on which you want the payment batch run to process the payment schedule item.
8. Enter the amount that must be paid for the reference record by processing the payment schedule item.
9. Save your work.