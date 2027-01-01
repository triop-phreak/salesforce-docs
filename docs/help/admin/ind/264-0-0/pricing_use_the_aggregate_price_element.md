---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2907182091a81bf2d82a651dda4c67a7b49e6848287cd00f316111d918688eb3
title: Use the Aggregate Price Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_use_the_aggregate_price_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_use_the_aggregate_price_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93211ce34fc986d807e6325faab823812f7e80d2c94f2176bd1d824d80893b19
description: Aggregate and show the price of a group of products based on product categories, product types, or other groups of line items.
products:
  - Revenue Cloud
release: "264"
---
# Use the Aggregate Price Element

Aggregate and show the price of a group of products based on product categories, product types, or other groups of line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76823e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76823e84 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76823e84 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important When using the Aggregate Price element, be careful not to create pricing loops by incorrectly mapping values in your pricing procedure. For instance, a circular dependency forms when the Net Unit Price is set by Input Unit Price, but then Input Unit Price is changed by an aggregate element that also relies on Net Unit Price. This creates a never-ending loop where Net Unit Price keeps updating, preventing it from settling on a final value and causing performance problems or wrong calculations.

Let's look at a scenario where we group products by their category. We'll add three products: laptops, printers, and Quip software. Laptops and printers will be assigned to the Electronics category, while Quip's category will be Software. Using this data, we'll calculate the aggregate price for each product category.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

- In the Aggregate Price element, the Output and GroupBy tags must belong to the same hierarchical level within the context.
- When you use the Aggregate Price element to calculate an average for the Currency data type, the average value can have up to 16 decimal places.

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
4. Add the Aggregate Price element and specify these variable values.
    1. Group By: ProductCategory
        
        The Group By field sets your grouping criteria by searching for the criteria according to which the aggregation is performed.
    2. Formula: SUM (ItemNetTotalPrice)
        
        This is the aggregation formula used to calculate the pricing.
    3. Output Variable: ItemGroupSummarySubtotal
        
        The output variable contains the context tag that stores the output derived from the aggregation formula. ![Aggregate Price window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_aggregate_price.png)
5. To override the pricing output of a variable use the **Write Back** condition.
6. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
7. Finally, set your preferences to view pricing information, profile access, and rank information.
8. Save your procedure.
9. Click **Simulate** to test your procedure. Enter the input values for your products and click **Simulate** again.
    
    Aggregate pricing changes can't be viewed in the waterfall view. However, the JSON output provides insight into how the aggregate prices were calculated based on the product category. Based on our example, the aggregate price of products belonging to the Electronics category is calculated by summing their individual prices ($141,615 + $4,975), resulting in an ItemGroupSummarySubtotal of $146,590. This confirms that your procedure is working as expected.
    
    ![Aggregate Price waterfall view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_aggregate_JSON_op.png)