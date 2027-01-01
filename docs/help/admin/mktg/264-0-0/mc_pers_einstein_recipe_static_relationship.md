---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 039d1ea5ddd37c7b3063b322d978887cdf9a94105935a338f3cb1f95fc7e28e0
title: Use a Static Relationship in an Einstein Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_einstein_recipe_static_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_static_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f998de636112cca46d9acaba193448240fca788c83583f350f1a8d30ed737676
description: After you associate products with each other in a static relationship, you can use it as an ingredient in Einstein Recipes to define which products to recommend with other products. When making recommendations, Personalization considers any static relationships you’ve configured.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Use a Static Relationship in an Einstein Recipe

After you associate products with each other in a static relationship, you can use it as an ingredient in Einstein Recipes to define which products to recommend with other products. When making recommendations, Personalization considers any static relationships you’ve configured.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17563e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17563e38 ">To add static relationships:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17563e38 ">A role with Recipes Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note This ingredient is available only if:

- You have Static Relationships enabled for your account, and
- You’re tracking products on the dataset.

1. Before you can use the static relationship ingredient in an Einstein Recipe, you must define static relationships to associate products with one another in your catalog. For more information, see [Define Static Relationships](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_relationship_define.htm&release=264.0.0&type=5 "Define static relationships to associate products with one another in your catalog. You can use static relationships as ingredients in Einstein Recipes to help determine which additional related products to recommend to your customers.").
2. In the **Machine Learning** section of the main navigation, click **Einstein Recipes.**
3. Click **New Recipe**.
4. Enter a **Name** for the recipe.
5. Click **Recommendation Type** and select **Product** from the dropdown.
6. On the **Ingredients** tab, click **Add ingredient** and select **Static Relationship** from the dropdown.
7. Select parameters for the ingredient.
8. Add additional ingredients, exclusions, inclusions, boosters, and variations as necessary.
9. Save your work.