---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54dcea0bb1bb1b337fc7d605c0d95a8a13468660427846e34c4ad04331cf9f68
title: Calculate the Derived Price of Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_calculate_the_derived_price_of_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_calculate_the_derived_price_of_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc2fd29d0e217ac96089a898f23c3e5b612db5e04e8ad2d6b3f7fb2295cf82ac
description: Use the discovery procedure and the derived price element in a pricing procedure, to calculate a product’s price from another product or asset.
products:
  - Revenue Cloud
release: "264"
---
# Calculate the Derived Price of Product

Use the discovery procedure and the derived price element in a pricing procedure, to calculate a product’s price from another product or asset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132052e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132052e82 ">To create pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132052e82 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132052e82 ">To run pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132052e82 ">Salesforce Pricing Run Time</td>

          </tr>

        </tbody>
      </table>

Let's calculate the price of a laptop bag when a user purchases a Laptop Pro Bundle. Our pricing strategy is to tie the price of the laptop bag to the Laptop Pro Bundle. We'll price the laptop at 10% of the Laptop Pro Bundle's price.

## Create Derived Products

Before you begin, remember these key pieces of information.

- The derived and source products must belong to the same price book. In our example, we’re using the predefined Standard Price Book.
- If you select Header (Quote Line) as your pricing source, you don’t need to provide a source product. You can calculate the derived price of a product from the total cart values.

1. From the App Launcher, find and select **Products**.
2. Under the Product Name, click **Laptop Bag**.
3. On the Related tab, under Price Books, select **Add Standard Price**.
4. Specify these details.
    1. Is Derived: Selected
    2. List Price: $0.00
    3. Product Selling Model: Evergreen Yearly
5. Save your changes.

## Create Derived Price Record

To determine the formula used to calculate the derived price of a product, you’ll need to create derived price records. The pricing data from the derived price records is stored in the Derived Pricing Entries decision table.

1. From the App Launcher, find and select **Derived Prices**.
2. Click **New**.
3. On the New Derived Price page, specify these details:
    1. Derived Pricing Scope: Transactional
    2. Pricing Source: Product
    3. Price Book: Standard Price Book
    4. Derived Product: Laptop Bag
    5. Source Product: Laptop Pro Bundle
    6. Formula: ListPrice \* 0.10
    7. Effective From: 01-01-2025
4. Save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

Refresh the **Derived Pricing Entries** and the **Price Book Entries V2** decision tables to ensure that the derived pricing records are available for pricing.

## Configure Your Discovery Procedure

1. From the App Launcher, find and select **Discovery Procedures**.
2. Select the **Default Discovery Procedure**.
3. Delete the Asset Discovery element. Since our scenario is transactional, we don’t need this element.
4. Save the discovery procedure as new discovery procedure and provide a name.
    
    For our example, you can name your discovery procedure as Discovery Procedure for Derived Pricing.
5. Click **Simulate**.
6. Provide your input values.
    
    Remember that the Laptop Pro Bundle's DerivedPricingAttribute field must be set to **false**, because it is the source product. The Laptop Bag's DerivedPricingAttribute fields must be set to **true** because we’ll derive it's price from the source product.

You’ll not see the results in waterfall view. The purpose of simulating the discovery procedure is to fetch all the contributing factors and write them back into the context definition.

## Create a Pricing Procedure for Derived Price

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important You can’t apply discount distribution to a pricing procedure that was used to calculate a product's derived price.

1. Create a pricing procedure. To create a pricing procedure, follow the first 5 steps in [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&language=en_US).
2. Click ![Add Element icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_elements_icon.png)to add the Pricing Setting element and map these variables.
    - Input Variables
        - Line Item: LineItem
        - Is Derived: DerivedPricingAttribute
    - Output Variables
        - Price Waterfall: price\_water\_fall
        - Net Unit Price: NetUnitPrice.
        - Subtotal: ItemNetTotalPrice
3. Add the List Price element to fetch the base price of the product.
    
    Under Lookup Table Details, select the **Price Book Entries V2** decision table and map these variables.
    
    - Input Rule Variables
        - Product: Product
        - Price Book: PriceBooks
        - Product Selling Model: ProductSellingModel
    - Input Variables
        - Quantity: LineItemQuantity
    - Output Variables
        - List Price: ListPrice
        - Subtotal: ItemNetTotalPrice
4. Add the Derived Price element to calculate the derived price. Map these input variables.
    - Quantity: LineItemQuantity
    - Contributing Net Unit Price: ContributorUnitPrice
    - Contributing Sub Total: ContributorTotalPrice
    - Contributing Source: ContributorSource
    - Contributing Scope: ContributorScope
    - Transactional List Price: ListPrice
    - Non-Transactional List Price: ContributorListPrice
    - Derived Formula: ContributorFormulaInput
    - Contributor: Contributor
    - Contributing Product: ContributorProduct
    - Header Total: TotalAmount
5. Click ![Pricing Procedure Builder icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_procedure_builder_icon.png)and select **Include in Output**.
6. Finally, set your preferences to set profile access and rank information.
7. Save your procedure.
8. Click **Simulate** to test your procedure.
9. Enter the input values for your contributor product (Laptop Pro Bundle) and the derived product (Laptop Bag). Click **Simulate** again.
    
    The price waterfall shows the Laptop Bag’s price was derived from the Laptop Pro Bundle, confirming that your procedure is working as expected.
    
    ![Derived Price waterfall view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_derived_price.png)