---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89129e112bc345311a85f287e030bb655e75eb2fc7980fc50a9347aa7bba3655
title: Fetch the List Price of a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_add_list_price_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_add_list_price_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a899241a6b5d571f525eabb7d49e7b4ef37f4e6c57893db8bc5acfcdba3ce76
description: To get the base price of a product for pricing procedure execution, use the List Price element. The list price serves as a starting point for calculating the final price before applying any discounts or adjustments.
products:
  - Revenue Cloud
release: "264"
---
# Fetch the List Price of a Product

To get the base price of a product for pricing procedure execution, use the List Price element. The list price serves as a starting point for calculating the final price before applying any discounts or adjustments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88903e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88903e82 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88903e82 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

An organization might have different prices for the same product, depending on scenarios such as sales territories or sales cycles. These various list prices for products are tracked as price book entries within a price book.

In a pricing procedure, the list price of a product or line item is fetched from the Price Book Entries decision table. If you are calculating the derived price of a product, fetch the list price from the Price Book Entries V2 decision table.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If the decision table doesn't return a match for a line item, the List Price element retains the values that preceding elements calculated for output variables, such as List Price and Subtotal. The element doesn't reset these values to zero.

Let's explore using the List Price element in a pricing procedure:

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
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
4. [Simulate and activate your pricing procedure.](https://help.salesforce.com/s/articleView?id=ind.pricing_simulate_activate_pricing_procedure.htm&language=en_US)
    
    ![List Price Waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_list_price_waterfall.png)