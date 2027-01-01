---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dc1283036e902bff88f167e541daa59da563b01c31a8c2110fc478b5e9eed6d
title: Ensure Price Transparency Using the Price Tracking Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_ensure_price_transparency_using_the_price_tracking_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_ensure_price_transparency_using_the_price_tracking_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 852b35da2bf34bf9f37782e29b4d30830ae8278a288680d077eb78bd8f3fc53d
description: Verify if your product prices are tracked, monitored, and captured using the Price Tracking element.
products:
  - Revenue Cloud
release: "264"
---
# Ensure Price Transparency Using the Price Tracking Element

Verify if your product prices are tracked, monitored, and captured using the Price Tracking element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205639e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205639e43 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205639e43 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

Let's consider a scenario where an e-commerce channel wants to fetch the LaptopPro Bundle’s tracked maximum price from a transaction. You can use the Price Tracking element to fetch the tracked maximum price for the LaptopPro Bundle along with its price book, product selling model, and currency combination. This can then be displayed or used in evaluations.

1. [Configure a pricing procedure](https://help.salesforce.com/s/articleView?language=en_US&id=ind.pricing_calculate_volume_or_tiered_discounts_with_cumulative_pricing.htm).
2. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png)to add the Pricing Setting element and map these variables.
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
3. Add the List Price element to fetch the base price of the product.
    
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
4. Add the Manual Discount element and map these variables.
    - Adjustment Type: AdjustmentType
    - Adjustment Value: AdjustmentValue
    - Quantity: LineItemQuantity
    - Input Unit Price: NetUnitPrice
5. Add the Price Tracking element.
    
    Under Lookup Table Details, select the **Price Book Entries V2** decision table and specify the following details.
    
    - Select Get as the Action Type.
    - Map these input rule variables.
        - Price Book: PriceBooks
        - Product: Product
        - Product Selling Model: ProductSellingModel
    - Map these output variables.
        - Saved Min Recorded Price: ItemRecordedPrice
        - Saved Max Recorded Price: ItemMaxRecordedPrice\_std
6. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
7. Finally, set your preferences to view pricing information, profile access, and rank information.
8. Save your procedure.
9. Click **Simulate** to test your procedure. Enter the input values for your laptop product and click **Simulate** again.
    
    The price waterfall shows the manual discounts used to calculate the final price of the laptops. However to track the saved recorded price is visible in the JSON format only. ![Manual Discount Waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_price_tracking_element.png)

When a pricing procedure runs or is simulated, every result is saved in the Product Price History Log entity. For each pricing calculation, if the new price is higher than the previously stored maximum price for maximum price tracking, the existing entry in the Product Price History Log entity for that specific product, product selling model, and price book combination is overwritten. This ensures that at the end of each day, only the highest price for a given product and its combination is recorded in the Product Price History Log entity.

The Product Price Range entity then stores this maximum price for a specified duration, specifically for a product, product selling model, and price book combination. This table is the primary source used when fetching price history using the Get or Get & Save actions within the system.