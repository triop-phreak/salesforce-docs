---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf0498bdbc8e07ae24c31f2ccd7faeea9a03347f871202ec090085e5cc75f74d
title: Calculate Attribute-Based Discounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_calculate_attribute_based_discounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_attribute_based_discounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cae8e649596923e1427229cd743690e16aaa5a11d08d59e64b3f86caec79ba17
description: Determine the price of a product based on the discounts configured for selected price impacting attributes.
products:
  - Revenue Cloud
release: "264"
---
# Calculate Attribute-Based Discounts

Determine the price of a product based on the discounts configured for selected price impacting attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145738e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145738e84 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145738e84 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

Let's use a scenario involving a large quantity of laptop purchases. We want to add a $10 override for any customer who purchased a laptop with a display resolution over 4K.

## Create an Attribute Based Adjustment Record

1. [Create an attribute based adjustment record](https://help.salesforce.com/s/articleView?id=ind.pricing_create_attribute_based_adjustments.htm&language=en_US).
2. Specify these details.
    1. Price Adjustment Schedule: Standard Price Adjustment Tier
    2. Product: Laptop
    3. Adjustment Type: Override
    4. Adjustment Value: 10
    5. Effective From: 01-01-2025
    6. Product Selling Model: One Time
3. Click **Next**.
4. Set the following condition.
    1. Attribute: Display. (The price impacting attribute will be pre-populated)
    2. Operator: Equals
    3. Value: 4K Built-in Display
5. Save your changes.
6. On the Details tab, on the Standard Attribute Based Adjustment page, select **Active**.
7. Save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important We recommend refreshing the Attribute Discount Entries decision table to ensure that the attribute based adjustment records are available.

## Create a Constant for a Attribute Based Adjustment Variable

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
2. On the Pricing Procedure builder canvas, click ![Pricing Elements icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_elements_icon.png).
3. On the Resource Manager panel, click **Add Resource**.
4. In the Add New Resource page, specify these details.
    1. Resource Type: Constant
    2. Resource Name: AttributePAS
    3. Data Type: Text
    4. Default Value: Enter the attribute based adjustment ID from the browser.
        
        You can locate the value of your variable by going to the associated record. For example, to locate a price adjustment schedule ID, open the price adjustment schedule record page. The price adjustment schedule ID is shown in the browser’s URL. ![Price Adjustment Tier Browser ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_browser_id.png)
5. Save your changes.

## Add the Attribute-Based Price Element

1. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png)to add the Pricing Setting element and map these variables.
    - Input Variables
        - Line Item: LineItem
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
2. Add the List Price element to fetch the base price of the product.
    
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
3. To add the Attribute-Based Price element, search for and add the Attribute Discount Entries decision table and map these variables.
    - Input Rule Variables
        - Price Adjustment Schedule: AttributePAS
        - Product: Product
        - Product Selling Model: ProductSellingModel
        - Effective From: EffectiveFrom
        - Effective To: EffectiveFrom
    - Input Variables
        - Attribute Name: Attribute
        - Attribute Value: AttributeValue
        - Quantity: LineItemQuantity
        - Is Price Impacting: PriceImpactingAttribute
        - Input Unit Price: ListPrice
4. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
5. Finally, set your preferences to view pricing information, profile access, and rank information.
6. .
7. Save your procedure.
8. Click **Simulate** to test your procedure.
9. Provide the following attribute-specific input values.
    - AttributeValue: 4k Built-in Display
    - PriceImpactingAttribute: true
    - Attribute: Display
10. Click **Simulate** again.
    
    The price waterfall shows the attribute-based discounts used to calculate the final price of the laptops, confirming that your procedure is working as expected.
    
    ![Attribute Discount Waterfall](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_attribute_based_price.png)