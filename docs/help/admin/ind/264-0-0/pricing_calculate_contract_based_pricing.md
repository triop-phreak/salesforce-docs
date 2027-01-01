---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96c5ca5c916d652dfa5ed4ddf99082457de60536b9a040c1abe0e5350dc9403f
title: Calculate Contract-Based Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_calculate_contract_based_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_contract_based_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b52340f017b0b2cc4a599e9117247ca507548014c8de01dabfe72d3b684e1b2
description: Before you begin to calculate contracted prices, do the following.
products:
  - Revenue Cloud
release: "264"
---
# Calculate Contract-Based Pricing

Before you begin to calculate contracted prices, do the following.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151497e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151497e82 ">To create pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151497e82 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

- Link your products to a contract.
- Calculate the base contracted prices. Use the **Contract Pricing Entries** decision table for this calculation.
- Enable contract-based pricing. In the relevant elements, select the **Use contract-based pricing** option.
- Set the **Contract Pricing** variable. When you enable contract-based pricing, you must provide a value for your Contract Pricing boolean variable. This variable determines if contracted prices will be generated.
- Filter the line items. Use the List Group element to filter out the line items that aren’t configured for additional discounts on their contracted price.

Let’s consider a scenario where we provide our customer with a flat base price of $75 for every monitor purchased. We’ll provide an additional 5% manual discount if our customer purchases 100 monitors.

## Define Contracts

1. From App Launcher, find and select **Contracts**.
2. Click **New**.
3. Specify these details.
    1. Account Name: GenePoint (This is based on our example only)
    2. Contract Start Date: 7/1/2025
    3. Contract Term (months): 12
4. Save your changes.

## Define Contract Item Prices

1. On the Related tab of the contract you just created, go to Contract Item Prices, and click New.
2. Specify these details.
    1. Under Item, select **Product**.
        
        Search for and select **Monitor**.
    2. Product Selling Model: One Time
    3. Price: $75
    4. Start Date: 7/2/2025, 12:00 PM
    5. End Date: 10/31/2025, 12:00 PM
    6. Adjustment Method: Range
3. Save your changes.

## Activate Your Contract

1. From App Launcher, find and select **Contracts**.
2. Select the contract you created.
3. On the approval flow, select **Activated**.
4. Select **Mark Status as Complete**.

## Refresh Your Decision Tables

Refresh your decision table to ensure the latest contract-specific data is available for pricing.

1. To refresh your decision table, from Setup, in the Quick Find box, search for and select **Decision Tables**.
2. Select **Contract Pricing Entries**, and click Refresh.

## Calculate the Contract-Based Price Using a Pricing Procedure

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
2. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png)to add the Pricing Setting element and map these variables.
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
3. Add the List Price element to fetch the base price of the product.
    
    Under Lookup Table Details, select the **Contract Pricing Entries** decision table.
4. Select **Use contract-based pricing**.
5. Map these variables.
    - Input Rule Variables
        - Contract: ItemContract
        - Item: Product
        - Product Selling Model: ProductSellingModel
        - Selling Model Type: SellingModelType
        - Start Date: StartDate
    - Output Rule Variables
        - Discount Type: ItemContractDiscountType
        - Discount Value: ItemContractDiscountValue
    - Input Variables
        - Quantity: LineItemQuantity
    - Output Variables
        - List Price: NetUnitPrice
        - Contract Pricing: IsContracted
6. Save your changes.
7. Add the List Group element.
    
    Configure the list operation to filter out all the line items with the configured contract prices. Based on our example, define a condition where if a contracted base price is found, then look for a contract based volume discount and apply it.
    
    - Filter Condition Requirements: All Conditions Are Met (AND)
    - Resource: IsContracted
    - Operator: Equals
    - Value: true
8. Within the list container, search for and add the Manual Discount element and map these variables.
    1. Adjustment Type: AdjustmentType.
    2. Adjustment Value: AdjustmentValue
    3. Quantity: LineItemQuantity
    4. Input Unit Price: NetUnitPrice
9. To stop pricing, within the list container, and under the Manual Discount element, add the Stop Pricing element.
10. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
11. Finally, set your preferences to view pricing information, profile access, and rank information.
12. Save your procedure.
13. Click **Simulate** to test your procedure.
14. Enter the input values for your monitor product and click **Simulate** again.
    
    The price waterfall shows the contracted price used to calculate the monitors' final price, including the flat 5% discount applied for purchasing over 100 units, confirming that your procedure is working as expected.
    
    ![Contract-based price waterfall view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_contract_price_waterfall.png)