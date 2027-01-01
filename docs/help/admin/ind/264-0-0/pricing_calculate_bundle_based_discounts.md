---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 817e48cb461aa6b2f23ee48451a56f7ee375a33044109e7c44179dfdcbf2e6ca
title: Calculate Bundle-Based Discounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_calculate_bundle_based_discounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_bundle_based_discounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab4f2a698fb4f9523fe9efab5244da75568f4ab51b3e980a78843918e521c668
description: Determine the price of a product based on the discounts configured for a set of products sold as a bundle.
products:
  - Revenue Cloud
release: "264"
---
# Calculate Bundle-Based Discounts

Determine the price of a product based on the discounts configured for a set of products sold as a bundle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212411e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212411e84 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212411e84 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

Let's create a scenario where customers who purchase the Laptop Pro bundle along with the Printer Bundle receive a special discount, significantly lowering the cost of the Printer Bundle compared to when it's purchased on its own.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important When InclusivePrice is true for any item in a bundle, the Bundle-Based Price element sets the item's price to zero. Pricing calculation stops for that item, and subsequent pricing procedure elements don't execute because its price is already included in the bundle price.

## Create a Bundle Based Adjustment Record

1. [Create a bundle based adjustment record](https://help.salesforce.com/s/articleView?id=ind.pricing_create_bundle_based_adjustments.htm&language=en_US).
2. Specify these details.
    1. Root Bundle: Laptop Pro Bundle
    2. Root Bundle Selling Model: One Time
    3. Parent Product: Laptop Pro Bundle
    4. Parent Product Selling Model: One Time
    5. Product: Printer Bundle
    6. Product Selling Model: One Time
    7. Adjustment Type: Override
    8. Adjustment Value: 20
    9. Effective From: 01-01-2025
    10. Price Adjustment Schedule: Standard Bundle Based Adjustment
3. Save your changes.
4. On the Details tab, on the Bundle Based Adjustment page, select **Active**.
5. Save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important We recommend refreshing the Bundle Based Adjustment Entries decision table to ensure that the bundle based adjustment records are available for pricing.

## Create a Constant for a Bundle Based Adjustment Variable

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
2. On the Pricing Procedure builder canvas, click ![Pricing Elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_elements_icon.png).
3. On the Resource Manager panel, click **Add Resource**.
4. In the Add New Resource page, specify these details.
    1. Resource Type: Constant
    2. Resource Name: BundleBasedAdjustmentId
    3. Data Type: Text
    4. Default Value: Enter the bundle based adjustment ID from the browser.
        
        You can locate the value of your variable by going to the associated record. For example, to locate a price adjustment schedule ID, open the price adjustment schedule record page. The price adjustment schedule ID is shown in the browser’s URL. ![Price Adjustment Tier Browser ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_browser_id.png)
5. Save your changes.

## Add the Bundle-Based Price Element

1. Now, add the Pricing Setting element and map these variables.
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
3. To add the Bundle-Based Price element, search for and add the **Bundle Based Adjustment Entries** decision table and map these variables.
    - Input Rule Variables
        - Price Adjustment Schedule: BundleBasedAdjustmentId
        - Product Selling Model: ProductSellingModel
        - Effective From: EffectiveFrom
        - Effective To: EffectiveFrom
        - Product: Product
        - Parent Product: MainItemProduct
        - Parent Product Selling Model: MainItemProductSellingModel
        - Root Bundle: RootItemProduct
        - Root Bundle Selling Model: RootItemProductSellingModel
    - Input Variables
        - Quantity: LineItemQuantity
        - Input Unit Price: ListPrice
4. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
5. Finally, set your preferences to view pricing information, profile access, and rank information.
6. Save your procedure.
7. Click **Simulate** to test your procedure. Enter the input values for your laptop product and click **Simulate** again.
    
    The price waterfall shows the bundle-based discounts used to calculate the final price of the printer bundle, confirming that your procedure is working as expected.
    
    ![Bundle Based Discount Waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_bundle_based_discount.png)