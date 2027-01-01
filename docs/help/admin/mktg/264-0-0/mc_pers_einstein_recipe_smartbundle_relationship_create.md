---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aef9463b3f9bb6282f2ffeabcc6205afd2880c7313c2b14dd5852ed32ae14e9
title: Create a SmartBundle Relationship in an Einstein Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_einstein_recipe_smartbundle_relationship_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_smartbundle_relationship_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 034121254c6d4ee45140a859e4b7ccd766861372edc2b866baaedd8e96ff2846
description: Create a SmartBundle relationship in an Einstein Recipe.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Create a SmartBundle Relationship in an Einstein Recipe

Create a SmartBundle relationship in an Einstein Recipe.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20564e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20564e38 ">To add SmartBundle relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20564e38 ">A role with Recipes Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. Before you can use the SmartBundle relationship ingredient in an Einstein Recipe, you must define a SmartBundle relationship to associate categories with one another in your catalog. For more information, see [Define a SmartBundle Relationship](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_smartbundle_relationship_define.htm&release=264.0.0&type=5 "Define SmartBundle relationships to associate categories with one another in your catalog. You can use SmartBundle relationships as ingredients in Einstein Recipes to recommend additional items to your customers. The SmartBundle ingredient considers items from SmartBundle-related categories that customers bought together in the same cart.").
2. In the **Machine Learning** section of the main navigation, click **Einstein Recipes**.
3. Click **New Recipe**.
4. Enter a **Name** for the recipe.
5. Click **Recommendation Type** and select **Product** from the dropdown.
6. On the **Ingredients** tab, click **Add ingredient** and select **SmartBundle** from the dropdown.
7. Add options for the ingredient.
8. Add additional ingredients, exclusions, inclusions, boosters, and variations.
9. Save your work.
10. Test the recipe with an item from the category of the anchor item’s SmartBundle relationship.