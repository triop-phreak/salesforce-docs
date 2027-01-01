---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adb33993ec52e380d057916c894763d6579d05762819930f0f18a7b07ac92d88
title: Manually Discount Product Prices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_add_manual_discount_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_add_manual_discount_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da40695a62b17227dfc9c726a2158dd16f8a61dc533fecd4ef7a9544b3655f9e
description: Manual discounts, also known as discretionary discounts, can be applied to products to provide additional price reductions.
products:
  - Revenue Cloud
release: "264"
---
# Manually Discount Product Prices

Manual discounts, also known as discretionary discounts, can be applied to products to provide additional price reductions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87397e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87397e79 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87397e79 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

Sales reps can be agile and adjust prices themselves to help their customers close strategic deals. They can also tailor pricing for unique deals, especially when situations become more complex. Manual discounts are not associated with decision tables, which makes it easy to integrate them into a pricing procedure and generate a custom discount within minutes.

For example, you could create pricing rules for a long-term user to receive an additional 10% discount on their frequent laptop purchases. Let's assume your customer has purchased over 150 laptops, and as a loyalty incentive, you want to offer them an extra 10% discount on every laptop.

1. [Create a pricing procedure to calculate volume discounts](https://help.salesforce.com/s/articleView?language=en_US&id=ind.pricing_calculate_volume_or_tiered_discounts_with_cumulative_pricing.htm).
2. Search for and add the Manual Discount element and map these variables.
    - Adjustment Type: AdjustmentType
    - Adjustment Value: AdjustmentValue
    - Quantity: LineItemQuantity
    - Input Unit Price: NetUnitPrice
3. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
4. Finally, set your preferences to view pricing information, profile access, and rank information.
5. Save your procedure.
6. Click **Simulate** to test your procedure. Enter the input values for your laptop product and click **Simulate** again.
    
    The price waterfall shows the manual discounts used to calculate the final price of the laptops, confirming that your procedure is working as expected.
    
    ![Manual Discount Waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_manual_discounts.png)