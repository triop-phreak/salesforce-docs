---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d560995c2e3616bac26866b30a986deeef92f0e903c3fabc4ad3d4fdf675571a
title: Build Pricing Rules with Formula-Based Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_formula_based_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_formula_based_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5f5ea4acd608230cb782fa79b2494becf7cf1568ad60941ef243680b2a5dfeb
description: Perform functions and mathematical calculations to generate the price of a product. Solve complex pricing scenarios by defining multiple formulas within a single Formula-Based Pricing element.
products:
  - Revenue Cloud
release: "264"
---
# Build Pricing Rules with Formula-Based Pricing

Perform functions and mathematical calculations to generate the price of a product. Solve complex pricing scenarios by defining multiple formulas within a single Formula-Based Pricing element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139807e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e79 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e79 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

Formula-based pricing offers a dynamic approach to price calculation that moves beyond static price lists and discounts. Businesses can define sophisticated pricing rules by using custom formulas and functions within pricing procedures. By leveraging various factors such as product attributes, customer segments, and real-time market conditions, organizations can create highly flexible and responsive pricing strategies.

Formula-Based Pricing is a powerful tool for implementing complex pricing models. It enables greater adaptability to changing business needs and market dynamics compared to traditional, less agile pricing methods. For supported operators and functions in Formula Based Pricing elements, see [Operators and Functions in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.operators_and_functions_in_expression_sets.htm&type=5&language=en_US).

Let’s use the Formula Based Pricing element to calculate the final cost for an order of 5 printers at US $200 each by applying a $40 discount, a 10% delivery charge, a 5% per-unit bulk discount, and a $20 rebate.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Formula Based Pricing doesn't support derived products on quote line items.

1. [Configure a pricing procedure](https://help.salesforce.com/s/articleView?language=en_US&id=ind.pricing_calculate_volume_or_tiered_discounts_with_cumulative_pricing.htm).
2. ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png)To add the Pricing Setting element, click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png), and map these variables.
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
4. Add the Formula-Based Pricing element, specify your formulas, and map the variables.
    
    You can add up to five formulas.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:22.22222222222222%">
              <col style="width:33.33333333333333%">
              <col style="width:22.22222222222222%">
              <col style="width:22.22222222222222%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139807e261">Scenario</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139807e264">Formula</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139807e267">Output Variable</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139807e270">Formula Logic</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e261 ">Apply promotional discount </td>

                <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e264 ">
                  <p style="margin-bottom:0;">(ListPrice * LineItemQuantity) - 40</p>
                </td>

                <td data-label="Output Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e267 ">ItemNetTotalPrice</td>

                <td data-label="Formula Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e270 ">Calculates the base price and applies a $40 discount.</td>

              </tr>
              <tr class="">
                <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e261 ">Provide bulk purchase discounts </td>

                <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e264 ">
                  <p style="margin-bottom:0;">ItemNetTotalPrice * 0.05</p>
                </td>

                <td data-label="Output Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e267 ">ItemDiscountAmount</td>

                <td data-label="Formula Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e270 ">Applies a 5% discount on the net price.</td>

              </tr>
              <tr class="">
                <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e261 ">Calculate the base cost and promotional discount</td>

                <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e264 ">
                  <p style="margin-bottom:0;">ItemNetTotalPrice - ItemDiscountAmount</p>
                </td>

                <td data-label="Output Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e267 ">ItemNetTotalPrice</td>

                <td data-label="Formula Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e270 ">Calculates the net price of each line item.</td>

              </tr>
              <tr class="">
                <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e261 ">Adjust delivery charges</td>

                <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e264 ">
                  <p style="margin-bottom:0;">ItemNetTotalPrice * 0.10</p>
                </td>

                <td data-label="Output Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e267 ">ItemTotalAdjDistAmount</td>

                <td data-label="Formula Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e270 ">Adds a 10% delivery charge.</td>

              </tr>
              <tr class="">
                <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e261 ">The quantity of the purchased product</td>

                <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e264 ">LineItemQuantity</td>

                <td data-label="Output Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e267 ">ItemProductAmount</td>

                <td data-label="Formula Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e270 ">Adds item quantities.</td>

              </tr>
              <tr class="">
                <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e261 ">Add rebate to the final amount</td>

                <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e264 ">ItemNetTotalPrice + ItemTotalAdjDistAmount - 20</td>

                <td data-label="Output Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e267 ">TotalLineAmount</td>

                <td data-label="Formula Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d139807e270 ">Applies a flat discount of $20.</td>

              </tr>
            </tbody>
          </table>
5. To test your procedure, click **Simulate**. Enter the input values for your printer product, and click **Simulate** again.
    
    The price waterfall shows the formulas used to apply discounts and determine the price of the printers, confirming your procedure is working as expected.