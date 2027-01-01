---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76d6d843e1b4a4d9e2fe9f85c2828736c42b36db5236dc4db83f6b28a47eb9be
title: Use the Discount Distribution Service Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_use_the_discount_spread_service_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_discount_spread_service_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31d4f49f2dcb8a92d8c9a628f0c9e88a6b781d740d318d171f5d2eca668f66f8
description: To calculate discounts that can be spread evenly across all line items or specifically across a subsection of line items, use the Discount Distribution Service element.
products:
  - Revenue Cloud
release: "264"
---
# Use the Discount Distribution Service Element

To calculate discounts that can be spread evenly across all line items or specifically across a subsection of line items, use the Discount Distribution Service element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125541e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125541e38 ">To create pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125541e38 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

Let’s look at a scenario where we are applying a $300 discount equally across a laptop and a printer on their net unit price.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note To configure header adjustments that apply discounts to an entire quote or order using the Discount Distribution Service element, see [Header Adjustments Overview](https://help.salesforce.com/s/articleView?id=ind.qocal_header_adjustments_overview.htm&type=5&language=en_US).

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
2. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png)to add the Pricing Setting element and map these variables.
    
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
    
    Remember, Discount Distribution Service doesn't support derived products on quote line items, so don't map your **Is Derived** variable.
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
4. Add the Discount Distribution Service element.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important You can only add the Rounding Values and Aggregate Price element after the Discount Distribution Service element in a pricing procedure.
5. Select the line items that must be eligible for a discount. In our example, we aren't selecting any because we want all input line items in the quote to be considered for calculation.
    
    If you've selected either of the options, this is how the procedure would read the information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d125541e212-option" id="d125541e216">Lookup Table</th>

            <td style="vertical-align:top;" headers="d125541e212-desc d125541e216">
              <p>Discounts are distributed across all line items based on the decision table
                you select to retrieve data from.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d125541e212-option" id="d125541e226">Define participating conditions</th>

            <td style="vertical-align:top;" headers="d125541e212-desc d125541e226">
              <p>Discounts are applied to quotes based on the conditions you set. For example,
                you could set a condition to apply discounts to quotes where the product category is
                <strong class="uicontrol">Electronics</strong> and the product's Net Unit Price doesn't exceed
                $150.
              </p>
            </td>

          </tr>
        </tbody></table>
6. Map these variables.
    - Input Variables
        - Header Discount Type: HeaderDiscountType
        - Header Discount Value: HeaderDiscountValue
        - Header Distribution Logic: HeaderDistributionLogic
        - Header Distribution Type: HeaderDistributionType
        - List Price: ListPrice
        - Quantity: LineItemQuantity
        - Line Item: Lineitem
        - Input Unit Price: ListPrice
        - Minimum Net Unit Price: MinimumNetUnitPrice
    - Output Variables
        - Discount Value: LineItemDiscountValue
        - Distribution Type: LineItemDistributionType
        - Discount Type: LineItemDiscountType
        - Net Unit Price: NetUnitPrice
        - Subtotal: ItemNetTotalPrice
7. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
8. Finally, set your preferences to view pricing information, profile access, and rank information.
9. Save your procedure.
10. Click **Simulate** to test your procedure.
    
    Specify the input values for a laptop and printer along with the header discount details which is a $300 discount that must be equally or proportionally applied across all line items.
11. Test your input values by specifying the discount distribution logic as **Equals** and click **Simulate** again.
    
    ![Discount Equally Spread](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_DSS_equals.jpg)
12. Now, change your input values by specifying the discount distribution logic as **Proportionate** and click **Simulate** again.
    
    ![Discount Proportionally Spread](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_DSS_proportionate.jpg)

Now, let's use the same scenario to learn how floor limits are set and how you can store the remainder amount for future use. Go back to the Discount Distribution Service element and select **Set floor price limit**. Here, under the Floor Price Limit section, select **Store remainder amount** and map the TotalRemainderAmount tag to the Total Remainder Amount variable.

![Floor Price Limit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_set_floor_price_limit.jpg)

Let's simulate this scenario. In your input value, change the HeaderDiscountValue as $900 instead of $300.

Upon simulation, since we've provided floor prices (the Minimum Net Unit Price) for the printer and laptop, after applying discounts equally across the products, you'll see a remainder amount after the system honors their floor prices. This remainder amount value is then written back to the TotalRemainderAmount tag.

![Total Remainder Amount JSON](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_DSS_remainder_amount.jpg)