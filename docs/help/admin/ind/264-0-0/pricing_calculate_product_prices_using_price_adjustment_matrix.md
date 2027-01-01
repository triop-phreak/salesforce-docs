---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d870800933c98fa34bd2e1ca17fa6632d8f6416300c6b7c9dcbd8aa8ec0fe4b5
title: Calculate Product Prices Using Price Adjustment Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_calculate_product_prices_using_price_adjustment_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_product_prices_using_price_adjustment_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74c6abbce98f1d8c78967c289f2320ac7ea9b0b4c9678be2f0bf1a2c54146ba7
description: Let's look at a scenario where we want to apply custom percentage-based discounts using the Price Adjustment Matrix element.
products:
  - Revenue Cloud
release: "264"
---
# Calculate Product Prices Using Price Adjustment Matrix

Let's look at a scenario where we want to apply custom percentage-based discounts using the Price Adjustment Matrix element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153260e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153260e43 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153260e43 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

## Create a Custom Decision Table

1. From the App Launcher, search for and select **Lookup Tables** .
2. Select **Decision Table**.
3. Specify these details.
    1. Enter a name and then press Tab to autopopulate the API Name. For our example, we’re calling the decision table, **Price Adjustment Matrix Entries**.
    2. Select **Pricing** as the application usage.
    3. Select **Advanced** as the decision table type.
4. Click **Save & Next**.
5. Specify these decision table details.
    1. Source Object: Price Adjustment Tier.
    2. Set the following condition.
        
        Set the source object field as Name and the operator as Equals.
    3. Set another condition for the ID.
        
        Set the source object field as Id and the operator as Equals.
6. Ensure that the Condition Type is set to **All conditions are met (AND)**.
7. Specify the result details.
    1. Source Object Field: TierValue.
    2. Column Name: TierValue.
    3. Source Object Field: AdjustmentType.
    4. Column Name: AdjustmentType.
8. Click **Save & Next**.
9. Click **Save & Next** again.
10. Click **Finish**.
11. Activate your decision table.

## Map the Variables in Your Custom Decision Table

1. From Setup, in the Quick Find box, find and select **Pricing Recipes**.
2. Choose the pricing recipe that you want to modify. For our example, select **NGPDefaultRecipe**.
3. On the Price Adjustment Matrix tab, click **Modify**.
4. Select the custom decision table created by you. Here, select **Price Adjustment Matrix Entries**.
5. Map the following variables.
    1. AdjustmentValue: TierValue
    2. AdjustmentType: AdjustmentType
        
        When creating price adjustment tier records with AdjustmentType = Percentage, enter the percentage as a whole number. For example, enter 10 for a 10% discount (not 0.10 or 10%).
6. Save your changes.

## Use the Price Adjustment Matrix Element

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
4. Add the Price Adjustment Matrix element.
    
    The input rule variables shown below are specific to this example. Your variables will differ based on the source objects you selected in your custom decision table and the conditions and results you configured.
    
    Under Lookup Table Details, select the **Price Adjustment Matrix Entries** decision table and map these variables.
    
    - Input Rule Variables
        - Product: Product
        - Price Book: PriceBooks
        - Product Selling Model: ProductSellingModel
    
    - Input Variables
        - Quantity: LineItemQuantity
        - Input Unit Price: ListPrice
5. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
6. Finally, set your preferences to view pricing information, profile access, and rank information.
7. Save your procedure.
8. Click **Simulate** to test your procedure. Enter the input values for your product and click **Simulate** again.