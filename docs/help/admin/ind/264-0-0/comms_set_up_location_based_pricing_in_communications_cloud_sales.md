---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bab53735e11e1ed1f96116b9a3b76dadf82e7e9f6d702d31375a2a7933208da
title: Set Up Pricing in Revenue Cloud for Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_location_based_pricing_in_communications_cloud_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_location_based_pricing_in_communications_cloud_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02b3d5fb500484aff681e10096002efff8e4ad61cb9529637986e97fae12bead
description: Pricing in Revenue Cloud for Communications is a reliable and easy-to-use pricing solution that helps you price products based on their assigned locations or subscribers. Enable pricing by setting up context definitions, custom objects, decision tables, pricing recipes, and pricing procedures. Price products accurately and consistently.
products:
  - Communications
release: "264"
---
# Set Up Pricing in Revenue Cloud for Communications

Pricing in Revenue Cloud for Communications is a reliable and easy-to-use pricing solution that helps you price products based on their assigned locations or subscribers. Enable pricing by setting up context definitions, custom objects, decision tables, pricing recipes, and pricing procedures. Price products accurately and consistently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109397e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109397e71 ">To update context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109397e71 ">Context Service Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109397e71 ">To create decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109397e71 ">Rule Engine Designer </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109397e71 ">
              <p>To update pricing recipe:</p>
              <p>AND</p>
              <p style="margin-bottom:0;">To configure pricing procedure:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109397e71 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109397e71 ">To set up Salesforce Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109397e71 ">Salesforce Pricing Admin</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that you have an org with Revenue Cloud, Business Rules Engine, and Salesforce Pricing license enabled. See [Revenue Cloud documentation](https://help.salesforce.com/s/articleView?id=ind.revenue_lifecycle_management.htm&language=en_US).

- **[Customize Context Definition](https://help.salesforce.com/s/articleView?id=ind.customize_context_definition.htm&release=264.0.0&type=5)**  
    Configure your context definition, pricing procedures, rules library, and Dynamic Revenue Orchestrator settings for Revenue Cloud for Communications.

#### See Also

- [Design Your Pricing Model in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&language=en_US)

## Update Context Definitions

Before you update the context definitions, acquaint yourself with the various context definition elements. See [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&language=en_US) and [Map Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_map_context_definitions.htm&language=en_US).

1. Verify the default context definition used for pricing.
2. From Setup, in the Quick Find box, enter Context Service, and select **Context Definitions**.
3. On the Custom Definitions tab, locate ConsumerSalesContext context definition.
4. Verify that this is the context definition displayed. This is the default context definition used in Revenue Cloud for Communications.

If you were using the Sales Transaction Context or an extension of SalesTransactionContext before the winter '27 release, follow the steps in [Customize Context Definition](https://help.salesforce.com/s/articleView?id=ind.customize_context_definition.htm&release=264.0.0&type=5 "Configure your context definition, pricing procedures, rules library, and Dynamic Revenue Orchestrator settings for Revenue Cloud for Communications.") to update your context definition. Follow these steps if you want to extend the ConsumerSalesContext context definition.

## Create Custom Object and Decision Tables

1. Create the ItemLocationPrice custom object with the PriceBook, ProductSellingModel, Product, LocationCity, and UnitPrice fields.
    
      
    | Field Label | field name | data type |
    | --- | --- | --- |
    | Price Book | PriceBook\_\_c | Lookup(Price Book) |
    | Product Selling Model | ProductSellingModel\_\_c | Master-Detail(Product Selling Model) |
    | Product | Product\_\_c | Lookup(Product) |
    | Location | LocationCity\_\_c | Text(255) |
    | Unit Price | UnitPrice\_\_c | Currency(16, 2) |
2. Populate the product data into the custom object that you created.
3. From Setup, in the Quick Find box, enter Decision Tables and select it.
4. To create a decision table, click **New**.
5. Enter a name and API name for the decision table.
6. Select **Pricing** as the application usage.
7. Select the decision table type.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If the number of rows is less than 200, select **Standard**, and if the number of rows is more than 200, select **Advanced**.
8. Select **Create a Decision Table**.
9. Save your changes.
10. Select **Salesforce Object** as the source to create the decision table.
11. Select **itemLocationPrice** as the source object.
12. In the Conditions section, select **PriceBook\_\_c**, **ProductSellingModel\_\_c**, **Product\_\_c**, and **LocationCity\_\_c** as the source object fields, and **Equals** as the operator.
13. Similarly, click **Add Condition**, and add **ProductSellingModel\_\_c**, **Product\_\_c**, and **LocationCity\_\_c**.
14. Select **All Conditions are met (AND)** as the condition type.
15. In the Results section, select **UnitPrice** and **Id** as the source object fields.
16. Save your changes.
17. On the Behaviors page, click **Save & Next**.
18. Review the details, and click **Finish**.
19. Activate the decision table.

## Update Pricing Recipes

1. From Setup, in the Quick Find box, enter Pricing Recipes and select it.
2. Click the default pricing recipe.
3. On the Price Adjustment Matrix tab, click **Modify**.
4. Click ![Create Decision Table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/create_decision_table.png) to add the decision table that you created, and select **List Price** as the pricing component type.
5. Expand the decision table, and in the List Price Variable Mapping section, select **Unit\_Price\_\_c** as the unit price.
6. Save your changes.

## Add or Update Pricing Procedure

Before you update the pricing procedure, acquaint yourself with the various pricing elements. See [Pricing Elements](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_element.htm&language=en_US).

1. From the App Launcher, find and select **Expression Set Templates**.
2. Click **Revenue Management Default Pricing Procedure**.
3. Click **Save As**, and select **New Pricing Procedure**.
4. Enter a name for the pricing procedure, and save your changes.
5. For pricing recipient group-based quote line items, replace all occurrences of LineItemQuantity with ItemSalesTransactionRecipientScaledQuantity\_\_std.
6. If needed, to use attribute-based pricing, bundle-based pricing, and volume-based pricing, set the values of AttributePASIdConstant, BundlePASIdConstant, and VolumePASIdConstant from the resource manager to the corresponding price adjustment schedule IDs.
7. If needed, to use tier-based pricing, extend the list group element used for volume discount entries. Then, replace the decision table and price adjustment schedule with tier adjustment-specific details. For a price adjustment schedule, create a constant TierPASIdConstant, and set its value as required.
8. Add the **Assignment** element after the Pricing Setting element.
    1. Select **LineItemQuantity** as the input variable.
    2. Select **ItemSalesTransactionRecipientScaledQuantity\_\_std** as the output variable.
9. Add the **List Group** element after the Assignment element that you added.
    1. In the List Operation section, select **All Conditions Are Met (AND)** as the filter condition requirement.
    2. Select **ItemSalesTransactionRecipientGroup\_\_std** as the resource, and **Is Not Null** as the operator.
    3. Click **Add Condition**.
    4. Select **RecipientGroupMemberCount\_\_c** as the resource, and **Is Null** as the operator.
    5. Add the **Formula Based Pricing** element after a list operation within the List Group element.
    6. In the input variables section, enter 0 as the formula.
    7. Select **RecipientGroupMemberCount\_\_c** as the output variable.
10. Add the **List Group** element after the List Group element that you added.
    1. In the List Operation section, select **Custom Condition Logic is Met** as the filter condition requirement.
    2. Enter 1 AND (2 OR 3) as the custom condition logic.
    3. Select **ItemSalesTransactionRecipientGroup\_\_std** as the resource, and **Is Not Null** as the operator.
    4. Click **Add Condition**.
    5. Select **RecipientGroupExpectedCount\_\_c** as the resource, and **Is Null** as the operator.
    6. Click **Add Condition**.
    7. Select **RecipientGroupExpectedCount\_\_c** as the resource, and **Less Than** as the operator. Enter 1 as the value.
    8. Add the **Formula Based Pricing** element after a list operation within the List Group element.
    9. In the input variables section, enter 1 as the calculation formula.
    10. Select **RecipientGroupExpectedCount\_\_c** as the output variable.
11. Add the **List Group** element after the List Group element that you added.
    1. In the List Operation section, select **All Conditions Are Met (AND)** as the filter condition requirement.
    2. Select **ItemSalesTransactionRecipientGroup\_\_std** as the resource, and **Is Not Null** as the operator.
    3. Add the **Formula Based Pricing** element after a list operation within the List Group element.
    4. In the input variable section, enter LineItemQuantity \* MAX ( RecipientGroupExpectedCount\_\_c , RecipientGroupMemberCount\_\_c ) as the formula.
    5. Select **ItemSalesTransactionRecipientScaledQuantity\_\_std** as the output variable.
12. Add the **List Price** element after the List Group element that you added.
    1. Select the decision table that you created.
    2. In the input rule variables section, select **PriceBooks**, **Product SellingModel**, **Product**, and **RecipientCity** as the PriceBooks, ProductSellingModel, Product, and City variables, respectively.
    3. Select **ItemSalesTransactionRecipientScaledQuantity\_\_std** as the quantity for the input variables.
        
        The auto-populated value of the list price field is Constant\_UnitPrice\_<DT Name>\_LP.
    4. Select **ListPrice** as the list price for the output variables.
13. Add the **List Group** element after the List Group element that you added.
    1. In the list operation section, select **ListPrice** as the resource, and **Is Not Null** as the operator.
    2. Add the **Assignment** element after a list operation within the List Group element.
    3. Add **ListPrice** as the input variable, and **InputUnitPrice** as the output variable.
14. Add the **List Group** element after the List Group element that you added.
    1. In the list operation section, select **ListPrice** as the resource, and **Is Null** as the operator.
    2. Drag the **Price Book Entries** element to the List Group element after the list operation.
15. Save your changes by assigning a version number, rank, and start date time.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Select a **Start Date Time** that falls between the context definition's start time and the current date time.
16. Activate your pricing procedure.

## Set Default Pricing Procedure

1. From Setup, in the Quick Find box, enter Revenue Cloud and select **Revenue Settings**.
2. Select the pricing procedure that you created as the default pricing procedure.
3. Save your changes.

#### See Also

- [Design Your Pricing Model in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.pricing_salesforce_pricing.htm&language=en_US)