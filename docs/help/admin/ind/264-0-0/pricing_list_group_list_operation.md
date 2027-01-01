---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a546d480becf462573dca1c4c94ad00af43b6325ff4f233e15aaa873fda6734b
title: List Group and List Operation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_list_group_list_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_list_group_list_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40021e35e232175fdb59b18c8755aac2fcfe122350b33123d3776fe92c6295fc
description: Efficiently process lists of data and implement complex pricing logic and calculations by enabling filtering, value lookups, and various computations on line items.
products:
  - Revenue Cloud
release: "264"
---
# List Group and List Operation

Efficiently process lists of data and implement complex pricing logic and calculations by enabling filtering, value lookups, and various computations on line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138911e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138911e82 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138911e82 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

The List Group element serves as a container for processing individual line items within a list variable. It's a fundamental step element in the pricing procedure that facilitates iterating through a list and performing operations on its elements. Every list group must begin with a List Filter, which defines the initial criteria for narrowing down the list. Following the List Filter, a List Group can incorporate multiple calculation and lookup table components to further process the refined list.

The List Filter, as the initial element within a List Group, is solely responsible for filtering items in the input list based on predefined conditions, utilizing list variables to establish these criteria. For supported operators and functions in List Filter element, see [Operators and Functions in Expression Sets](https://help.salesforce.com/s/articleView?id=ind.operators_and_functions_in_expression_sets.htm&type=5&language=en_US).

Let's consider a scenario where you want to set conditions to only give discounts when a customer purchases 50 or more printer bundles. You can also set a limit to stop price calculations once this condition has been met. If your customer purchases less than 50 printer bundles, it doesn’t meet the condition, then the pricing procedure skips this step altogether.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Only one list filter can exist within a given list group.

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
4. Add the List Group element.
5. In the list group, configure the List Operation by setting a condition that a 10% discount on the final price of the printers can only be applied if the user purchased over 50 units.
    - Filter Condition Requirements: All Conditions Are Met (AND)
    - Resource: \# LineItemQuantity
    - Operator: Greater Than
    - Value: 50
6. Within the list container, add the Formula Based Pricing element and specify these variable values.
    - Calculation Formula: ItemNetTotalPrice - ( ItemNetTotalPrice \* 0.10 )
    - Output Variable: TotalLineAmount
7. To stop pricing, within the list container, and under the Formula Based Pricing element, add the Stop Pricing element.
8. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
9. Finally, set your preferences to view pricing information, profile access, and rank information.
10. Save your procedure.
11. Click **Simulate** to test your procedure. Enter the input values for your printer bundle product and click **Simulate** again.
    
    The price waterfall shows the formula used to calculate the total cost of the printer bundles with a discount of 10%. You also see that since the condition of over 50 printer bundles were met, the price calculation stopped, confirming that your procedure is working as expected.
    
    ![List Group waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_list_group_element.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important
    
    We recommend adding another filter condition to your List Group element, specifying that the value of the context tag isn’t a null. When pricing is executed on a quote or an order, if the tag doesn’t have a value or is null, the procedure will return an error.
    
    For example, if you add a filter condition to a line item indicating that the line item’s value is 100, then you must add a condition indicating that the line item’s value is not a null value. Your condition would look like this: **{LineItem equals isNotNull} AND {LineItem equals 100}**.