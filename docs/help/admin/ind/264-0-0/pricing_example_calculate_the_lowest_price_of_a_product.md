---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59c8b1eeceee5c067cdd2cc7f87511c80f12f6396274c35eaa531ea8d412351a
title: "Example: Calculate the Lowest Price of a Product"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_example_calculate_the_lowest_price_of_a_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_example_calculate_the_lowest_price_of_a_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 087181f92fc942a4c69ce1fde3946a31e65543d18ec56062b204bcec4136d8e0
description: Let’s determine the lowest price of a product using the List Price element.
products:
  - Revenue Cloud
release: "264"
---
# Example: Calculate the Lowest Price of a Product

Let’s determine the lowest price of a product using the List Price element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19487e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19487e84 ">To create pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19487e84 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

## Create a Procedure Output Resolution Record

1. From the App Launcher, find and select **Price Management**.
2. From the app navigation menu, select **Procedure Output Resolution**.
3. Click **New**.
4. Specify these details.
    1. Name: BestPrice
    2. Pricing Element: List Price
    3. Resolution Formula: MIN(ListPrice)
5. Activate your procedure output resolution record.
6. Save your changes.

## Create a Constant for a Resolution Strategy

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
2. On the Pricing Procedure builder canvas, click ![Pricing Elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_elements_icon.png).
3. On the Resource Manager panel, click **Add Resource**.
4. In the Add New Resource page, specify these details.
    1. Resource Type: Constant
    2. Resource Name: ResolutionStrategyMinPrice
    3. Data Type: Text
    4. Default Value: BestPrice. This is the procedure output resolution record that you created in the step above.
5. Save your changes.

## Use the List Price Element to Calculate the Lowest Price

1. Add the Pricing Setting element and map these variables.
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
2. Add the List Price element to fetch the base price of the product.
    
    Under Lookup Table Details, select the **Price Book Entries V2** decision table
3. Select **Enable Output Resolution**.
4. Map these variables.
    - Input Rule Variables
        - Product: Product
        - Price Book: PriceBooks
        - Product Selling Model: ProductSellingModel
    - Input Variables
        - Quantity: LineItemQuantity
    - Output Variables
        - List Price: ListPrice
        - Subtotal: ItemNetTotalPrice
    - Resolution Variables
        - Resolution Strategy: ResolutionStrategyMinPrice
        - Use As List: Price Book
5. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
6. Finally, set your preferences to view pricing information, profile access, and rank information.
7. Save your procedure.
8. Click **Simulate** to test your procedure. Enter the input values for your laptop product and click **Simulate** again.
    
    The price waterfall shows that the pricing engine has looked through all the available price books in the org and found the best (minimum) price for the Laptop product, confirming that your procedure is working as expected.
    
    ![Minimum Price Waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_output_waterfall.png)