---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9662edd8abf55b11a75b73d5c47117347f7e3addef3614e900cb43d1f8f7caa9
title: Calculate Volume or Tiered Discounts with Cumulative Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_calculate_volume_or_tiered_discounts_with_cumulative_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_volume_or_tiered_discounts_with_cumulative_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8425607c493b8479999f468c590f25d3c438bac155dd9a17b50af5bd8ef406b
description: Determine the discount of a product based on the quantity purchased. Automatically calculate discounts on volume and tier-based quantities, including discounts from past orders.
products:
  - Revenue Cloud
release: "264"
---
# Calculate Volume or Tiered Discounts with Cumulative Pricing

Determine the discount of a product based on the quantity purchased. Automatically calculate discounts on volume and tier-based quantities, including discounts from past orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60322e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60322e84 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60322e84 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

Calculate bulk laptop purchases by using the Volume Discount element within the pricing procedure.

#### See Also

- [Calculate Cumulative Quantity Pricing for Contractual Discounts](https://help.salesforce.com/s/articleView?id=ind.qocal_cumulative_quantity_contract_pricing.htm&language=en_US)

## Create a Price Adjustment Tier Records

1. [Create a price adjustment tier record](https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_tiers_volume_discounts.htm&language=en_US).
2. Specify these details.
    1. Price Adjustment Schedule: Standard Price Adjustment Tier
    2. Product: Laptop
    3. Tier Type: Percentage
    4. Tier Value: 10
    5. Lower Bound: 100
    6. Upper Bound: 299
    7. Effective From: 01-01-2025
    8. Product Selling Model: One Time
3. Click **Save & New**.
4. Create another price adjustment tier record with these details.
    1. Price Adjustment Schedule: Standard Price Adjustment Tier
    2. Product: Laptop
    3. Tier Type: Percentage
    4. Tier Value: 25
    5. Lower Bound: 300
    6. Effective From: 01-01-2025
    7. Product Selling Model: One Time
5. Save your changes.
6. Close the tabs for the new price adjustment tiers that you created.
7. On the Details tab, on the Standard Price Adjustment Tier page, select **Active**.
8. Save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important We recommend refreshing the Volume Discount Entries decision table to make sure that the price adjustment tier records are available for pricing.

## Create a Constant for a Volume Based Adjustment Variable

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
2. On the Pricing Procedure builder canvas, click ![Pricing Elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_elements_icon.png).
3. On the Resource Manager panel, click **Add Resource**.
4. In the Add New Resource page, specify these details.
    1. Resource Type: Constant
    2. Resource Name: VolumePriceAdjustmentScheduleId
    3. Data Type: Text
    4. Default Value: Enter the price adjustment tier ID from the browser.
        
        You can locate the value of your variable by going to the associated record. For example, to locate a price adjustment schedule ID, open the price adjustment schedule record page. The price adjustment schedule ID shows in the browser’s URL. ![Price Adjustment Tier Browser ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_browser_id.png)
5. Save your changes.

## Add the Volume Discount Element

1. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png)to add the Pricing Setting element and map these variables.
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
2. Add the List Price element to fetch the base price of the product.
    
    Under Lookup Table Details, select the **Price Book Entries** decision table and map these variables.
    
    - Input Rule Variables
        - Product: Product
        - Price Book: PriceBooks
        - Product Selling Model: ProductSellingModel
    - Input Variables
        - Quantity: LineItemQuantity
    - Output Variables
        - List Price: ListPrice
        - Subtotal: ItemNetTotalPrice
3. To provide discounts on laptops when they’re purchased in bulk, add the Volume Discount element.
4. Search for and add the **Volume Discount Entries** decision table and map these variables.
    - Input Rule Variables
        - Price Adjustment Schedule: VolumePriceAdjustmentScheduleId
        - Lower Bound: LineItemQuantity
        - Upper Bound: LineItemQuantity
        - Product: Product
        - Product Selling Model: ProductSellingModel
        - Effective From: EffectiveDate
        - Effective To: EffectiveDate
    - Input Variables
        - Quantity: LineItemQuantity
        - Input Unit Price: InputUnitPrice
    - Output Variables
        - List Price: NetUnitPrice
        - Subtotal: ItemNetTotalPrice
5. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
6. Finally, set your preferences to view pricing information, profile access, and rank information.
7. Save your procedure.
8. Click **Simulate** to test your procedure. Enter the input values for your laptop product and click **Simulate** again.
    
    The price waterfall shows the volume discounts used to calculate the final price of the laptops, confirming that your procedure is working as expected.
    
    ![Volume Discount Waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_volume_discount_waterfall.png)

Using the same example, go back to the Volume Discount element and select **Use Cumulative Pricing**. Here, map the Lower Bound and Upper Bound input variables to the **AggregatedQuantity\_std** context tag.

![Use cumulative pricing checkbox](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_cumulative_pricing_checkbox.png)

On simulation, provide values for the AggregatedQuantity\_std variable to calculate the cumulative price of the laptop.

![Volume discounts with cumulative pricing waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_volume_cumulative_pricing.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Cumulative discounts calculate only when a quote is associated with a pricing contract that has the aggregation strategy set to Cumulative.