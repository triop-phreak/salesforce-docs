---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fa937fb52db810dc419eb96bedf81e0edc6b09bec653607f779fedbbacbc843
title: Change Billing Frequency on New and Existing Subscriptions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_change_billing_pricing_frequencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_change_billing_pricing_frequencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa268e371fe99e7e433784bc81924099f665c56cec721086830bee4aa60d3d56
description: You can update the billing frequency of a subscription at any time, such as by switching from monthly to annual or from annual to monthly. On active subscriptions, you can update the billing frequency from any cadence to any other, such as monthly to annual billing or vice versa, without canceling or recreating the subscription. To achieve this, sales reps make a zero-quantity, field amendment for the asset, to update the billing frequency, Billing automatically prorates the charges and applies the new billing cadence from the effective date.
products:
  - Revenue Cloud
release: "264"
---
# Change Billing Frequency on New and Existing Subscriptions

You can update the billing frequency of a subscription at any time, such as by switching from monthly to annual or from annual to monthly. On active subscriptions, you can update the billing frequency from any cadence to any other, such as monthly to annual billing or vice versa, without canceling or recreating the subscription. To achieve this, sales reps make a zero-quantity, field amendment for the asset, to update the billing frequency, Billing automatically prorates the charges and applies the new billing cadence from the effective date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189020e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189020e72 ">To change billing frequency on new and existing subscriptions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189020e72 ">
              <p>Billing Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Billing Operations User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note For orgs created in or upgraded to Spring ’26, perform a one-time task of adding the Change Billing Frequency checkbox to the Billing Treatment page layout.

- **[Examples: Impact of Billing Frequency Change](https://help.salesforce.com/s/articleView?id=ind.billing_change_billing_frequency_examples.htm&release=264.0.0&type=5)**  
    When you change billing frequency on a transaction as different from the pricing frequency, Billing prorates the total amount from the transaction over whole and partial billing periods. For any partial periods, Billing prorates the amount based on the billing frequency. Let’s understand the calculation process with a few examples.

## Change the Billing Frequency

Make sure that the product has a valid, active billing treatment, and the Change Billing Frequency checkbox is selected on that billing treatment.

1. Open the quote line record or open the Billing Information section of the order product.
2. For new sale orders, select the billing frequency or cadence, such as Weekly, Monthly, Quarterly, Semi-Annual, or Annual. For existing orders, initiate the billing frequency change as a zero-quantity, field amend action.
3. Save your changes, and then activate the order.
    
    On existing orders, Billing automatically prorates the charges and applies the new billing frequency from the effective date. Billing cancels existing billing schedules and generates updated billing schedules for the new billing frequency, which are picked up during invoice generation.

## Change the Billing Frequency by Using Create Standalone Billing Schedules API

Starting Summer ’26, you can use the Create Standalone Billing Schedules API to change billing frequencies of order products during a subscription period. Use the API to update multiple billing schedules from lower pricing frequency to higher billing frequencies and vice versa, directly from the Billing Schedule Group record.

In the [request body of the API](https://developer.salesforce.com/docs/atlas.en-us.260.0.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_requests_context_aware_standalone_billing_schedule_input.htm), specify these values in the transactionDetails property value of the amended transaction.

- Specify the billing schedule group ID for which you want to update the billing frequency in BillingScheduleGroupId\_\_std.
- Specify the billing frequency for the specific billing schedule group ID in BillingTermUnit\_\_std.
- Specify the date from when the update to the billing frequency is applicable in StartDate\_\_std.
- If the billing term unit is quarterly, semi-annual, or annual, then specify the month from when the billing frequency change is applicable in BillingStartMonth\_\_std.
- Specify Amend as the action type in BillingActionType\_\_std.
- Specify BillingFrequencyChange as the action subtype in BillingSubActionType.

Billing automatically handles complex proration and calculates the correct billing period amounts for the varied pricing and billing frequencies.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important When a billing schedule group is linked to an asset, initiate any new sale, amend, renew, or cancel actions directly from the order or asset. In such cases, use the Order to Billing Schedule flow or Create Billing Schedules for Orders API, and not the Create Standalone Billing Schedules API.