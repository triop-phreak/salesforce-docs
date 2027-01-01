---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da141f38e2eceec2e34d48cce627e457a54b6bd35a0dfa5c28faeea3047813e4
title: Simple Pricing Procedure Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_simple_pricing_procedure_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_simple_pricing_procedure_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 778271b9c2eb7dae7c69c7ae9a52911de5db8ba18ff44ff18d3c0f3e22f1bf21
description: Let’s configure and simulate a simple pricing procedure using some common pricing elements to calculate discounts for a laptop.
products:
  - Revenue Cloud
release: "264"
---
# Simple Pricing Procedure Example

Let’s configure and simulate a simple pricing procedure using some common pricing elements to calculate discounts for a laptop.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d225753e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225753e84 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225753e84 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225753e84 ">To use pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225753e84 ">Salesforce Pricing Run Time User</td>

          </tr>
        </tbody>
      </table>

To follow this example, make sure your organization is set up with the following.

- Decision tables
- Context Service enabled, with a defined context definition. You can also use one from Revenue Cloud.
- Two simple products called Laptop and Printer configured with necessary attributes and classifications. To learn how to create a simple product see, [Create Simple Products](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_simple_products.htm&language=en_US).
- Added the products as a price book entries to a price book. To learn more about price books and price book entries, see [Cost Books and Price Books](https://help.salesforce.com/s/articleView?id=ind.pricing_price_books_salesforce_pricing.htm&language=en_US).
- The required price adjustment schedule record created. To create a price adjustment schedule record, see [Create Price Adjustment Schedules](https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_schedules.htm&language=en_US).
- A constant resource created. To learn how to create constant resources, see [Create Constant Resources](https://help.salesforce.com/s/articleView?id=ind.pricing_create_constant_resource.htm&language=en_US).

1. Create a pricing procedure and associate it with a context definition. Ensure that the usage type is set to Pricing and save your procedure. Provide these details:
    - Name: Laptop Sales
    - Usage Type: **Pricing**
    - Context Definition: **SalesTransactionContext**
2. Open your pricing procedure and add the **Pricing Setting** element and map these variables.
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice
        - Subtotal: ItemNetTotalPrice
3. Let’s start by fetching the base price of the laptop using the List Price element. Under Lookup Table Details, select the **Price Book Entries** decision table and map these variables.
    - Input Rule Variables
        - Product:Product
        - Price Book: PriceBooks
        - Product Selling Model: ProductSellingModel
    - Input Variables
        - Quantity: LineItemQuantity
    - Output Variables
        - List Price: ListPrice
        - Subtotal: ItemNetTotalPrice. You can also leave this variable blank because you've already mapped the Subtotal variable in step 2.
4. To provide discounts on laptops when they’re purchased in bulk, add the **Volume Discount** element.
5. To the Volume Discount element, search for and add the **Volume Discount Entries** decision table and map these variables.
    - Input Rule Variables
        - Price Adjustment Schedule: VolumePriceAdjustmentScheduleId
        - Lower Bound: LineItemQuantity
        - Upper Bound: LineItemQuantity
        - Product: Product
        - Product Selling Model: ProductSellingModel
        - Effective From: EffectiveFrom
        - Effective To: EffectiveFrom
    - Input Variables
        - Quantity: LineItemQuantity
        - Input Unit Price: ListPrice
6. To empower sales reps to apply discretionary discounts and encourage sales of laptops to longtime customers, use the **Manual Discount** element. This discount type can be applied as a percentage or an amount. Map these input variables.
    - Adjustment Type: AdjustmentType
    - Adjustment Value: AdjustmentValue
    - Quantity: LineItemQuantity
    - Input Unit Price: NetUnitPrice
7. To calculate the aggregate price of a group of products, define the **Aggregate Price** element. In our example, let’s calculate the aggregate price of a laptop and printer at the line item level.
    1. In the Group By field, search for and select **ProductSellingModel** to group both the laptops and printers.
    2. Set a condition to decide the product quantities. Here, set:
        
        - Where: LineItemQuantity
        - Operator: Greater Than
        - Output Value: 2
    3. Enter the aggregation formula as:
        
        - Formula: SUM(ItemNetTotalPrice)
        - Output Variable: NetUnitPrice
8. Click ![Element Details icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png) and select **Include in Output**.
9. Finally, set your preferences to view pricing information, profile access, and rank information.
10. Save your procedure.
11. Click **Simulate** to test your procedure. Enter the input values for your laptop product and click **Simulate** again.
    
    The price waterfall shows the volume and manual discounts used to calculate the final price of the laptop and printer, confirming that your procedure is working as expected. ![Simple Pricing Procedure Waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_simple_procedure_example.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important If your simulation fails or you can't see the waterfall view, we recommend refreshing your decision tables and verifying if the input values entered are accurate.

Looking for a hands-on way to practice with Pricing Procedures? We've got just the thing! We recommend checking out this Trailhead resource: [Price Management with Revenue Cloud](https://trailhead.salesforce.com/content/learn/modules/price-management-with-revenue-cloud).