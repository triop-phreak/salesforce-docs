---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d72edd9809e6565b23a8732883a4518d802a81a7a139c234a13bf95fd310ccaf
title: Create a Proration Policy for a Subscription
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_a_proration_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_proration_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2aa69e4d847e3e7bc2d738bef9df7f172f1aa3bc830438d60b3f642f68154d4d
description: Manage charges for partial subscription periods and choose whether remainders are applied to the first or last pricing period.
products:
  - Revenue Cloud
release: "264"
---
# Create a Proration Policy for a Subscription

Manage charges for partial subscription periods and choose whether remainders are applied to the first or last pricing period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163131e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163131e81 ">To create a proration policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163131e81 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

To create a proration policy, you must have a term-defined or evergreen product selling model and a price book entry for the product.

## Create a Proration Policy

1. From the App Launcher, find and select **Proration Policies**.
2. Click **New**, and enter a descriptive name.
3. For Proration Policy Type, select **Standard Time Periods**.
4. For **Remainder Strategy**, select whether the pricing engine adds the remainder from a rounded calculation to the first or last pricing period.
    
    The remainder strategy makes sure that the sum of the pricing-period amounts equals the original amount. For example, dividing $100 equally across three pricing periods produces the round amount of $33.33 per period. The total is $99.99, with a difference of $0.01 remaining.
    
    If you add the remainder to the first pricing period, the pricing-period amounts are $33.34, $33.33, and $33.33. If you add the remainder to the last pricing period, the pricing-period amounts are $33.33, $33.33, and $33.34.
5. To prorate a subscription that includes part of a pricing period, select **Allow partial proration periods**.
    
    If you don't select this option, the pricing engine charges the full pricing period.
6. Save your changes.

## Assign a Proration Policy to a Product

Connect the product, its selling model, and the proration policy.

1. From the App Launcher, find and select **Price Books**.
2. Select a price book.
3. Under Price Book Entries, select the product.
4. On the Related tab, in the Product Selling Model Options related list, click **New**.
5. Select a term-defined or evergreen selling model.
    
    You can assign a proration policy only to a term-defined or evergreen product selling model.
6. Confirm that the Product field shows the product that you selected from the price book entry.
7. Select a proration policy.
8. To use this product selling model option as the default for the product, select **Default**.
9. Click **Save**.