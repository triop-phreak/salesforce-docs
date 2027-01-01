---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d18d4892f951a586618df9460c144579a5880d3ad8ad58944b2cfe50896d086
title: Create a Pricing Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_create_new_pricing_recipe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_create_new_pricing_recipe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dac500eb5472366418c8948de8711c661d0d017ba56fcc59baa51e938feb3733
description: Learn how to create a custom pricing recipe to group and associate your custom decision tables, enabling precise control over pricing calculations in your Salesforce org. This task is essential when the predefined recipe doesn't meet your specific business needs. Use the Subtype field to set up the default pricing recipe and decision tables for each cloud, such as Revenue Cloud or Life Sciences Cloud. While building or editing a pricing procedure, element lookups display only the decision tables linked to the default recipe of that procedure's subtype.
products:
  - Revenue Cloud
release: "264"
---
# Create a Pricing Recipe

Learn how to create a custom pricing recipe to group and associate your custom decision tables, enabling precise control over pricing calculations in your Salesforce org. This task is essential when the predefined recipe doesn't meet your specific business needs. Use the Subtype field to set up the default pricing recipe and decision tables for each cloud, such as Revenue Cloud or Life Sciences Cloud. While building or editing a pricing procedure, element lookups display only the decision tables linked to the default recipe of that procedure's subtype.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163342e41">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163342e41 ">To manage pricing recipes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163342e41 ">
              <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

- You must set up your decision tables before you use a custom pricing recipes.
- For pricing procedures created before Winter '27, Salesforce Pricing assigns Revenue Cloud as the default subtype.
- When you create or clone a pricing recipe, the Subtype field shows only the clouds that match your active org licenses.

1. From Setup, in the Quick Find box, find and select **Pricing Recipes**.
2. Enter a name for the new recipe.
3. Select a subtype from the dropdown.
    
    The Subtype field shows only the subtypes that are available based on your active cloud licenses. Each subtype can have multiple recipes, including one default recipe that you can change. You can change the subtype when cloning a recipe, but not while editing a recipe.
4. Save your changes.
    
    ![Add pricing recipe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_add_pricing_recipe.png)
5. Select the recipe that you created to open its details page.
6. On the recipe's detail page, select the Price Adjustment Matrix tab.
7. To add decision tables, click **Modify** and then select the decision tables you want to associate with this recipe.
    
    When you create a pricing procedure with the usage type set to Pricing, you will see the predefined decision tables and any custom ones you associated with this recipe.
8. Save your changes.