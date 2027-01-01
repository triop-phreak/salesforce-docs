---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1388650db564556a670da1d4077455f0cd374d143c4fbb976b33479d52f2b9bc
title: Roll Up Pricing Using the Aggregate Price Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_roll_up_pricing_using_the_aggregate_price_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_roll_up_pricing_using_the_aggregate_price_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a5a9690d70a43b03abf15ad32adce07c2d912fb7de0b2fbd2636d0d6007b940
description: Calculate the total price of a group of products using the Roll Up Price option using the Aggregate Price element. When you enable roll up price, the element first determines the price of each child product, and then, adds the total to a parent product.
products:
  - Revenue Cloud
release: "264"
---
# Roll Up Pricing Using the Aggregate Price Element

Calculate the total price of a group of products using the Roll Up Price option using the Aggregate Price element. When you enable roll up price, the element first determines the price of each child product, and then, adds the total to a parent product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177743e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177743e84 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177743e84 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

Let's look at a scenario where we want to roll up the prices of individual (child) products into the parent product of a bundle. With the Roll Up Price feature, we can determine the total price of the entire bundle, both child and parent products, using the Aggregate element. Here, the parent bundle is LaptopPro bundle and the child products are laptop and mouse.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important When calculating the roll up price for a group of products, you can't use the **Write Back** condition to override the pricing output of a variable.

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
4. Add the Aggregate Price element.
5. Select **Roll Up Price**.
6. Set the variable for the Parent Product as **ParentReference**.
7. Specify the formula variables.
    - Formula: SUM (NetUnitPrice)
    - Output Variable: ItemNetTotalPrice
8. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
9. Finally, set your preferences to view pricing information, profile access, and rank information.
10. Save your procedure.
11. Click **Simulate** to test your procedure. Enter the input values for your products and click **Simulate** again.

Aggregate pricing changes can't be viewed in the waterfall view. However, the JSON output provides insight into how the aggregate price of the bundle of products was calculated. Based on our example, the aggregate price of products belonging to the LaptopPro Bundle is the total price of the Laptop, the Mouse, and the Laptop Pro Bundle itself.

The sum of these products ($1,049 + $7.99 + $1,150) is stored in the ItemNetTotalPrice variable, which displays the amount as $2,206.99. This confirms that your procedure is working as expected.

![Roll Up JSON](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_roll_up_pricing.png)