---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e94e5ba0d89bf4a8fdf8216b63f42aee5274e44a1b36430df3710f7fa23abda
title: Variations in Einstein Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_einstein_recipe_variation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_variation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98e0ca7536b37eacf1bd7f1af541fd8f5e2907c3049ed5b41c8cba7ce1ba712b
description: Use variations in Einstein Recipes to modify the recommendations that Personalization presents so that your customers see a wider array of items. For example, you can configure a variation to force a recipe to show at most two items from the same category. So if a customer has an affinity for the "hats" category, Personalization recommends the two most relevant hats and a variety of other items from different categories.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Variations in Einstein Recipes

Use variations in Einstein Recipes to modify the recommendations that Personalization presents so that your customers see a wider array of items. For example, you can configure a variation to force a recipe to show at most two items from the same category. So if a customer has an affinity for the "hats" category, Personalization recommends the two most relevant hats and a variety of other items from different categories.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:16.025641025641026%">
        <col style="width:47.11538461538461%">
        <col style="width:36.858974358974365%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d16825e38">Variation </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d16825e41">Description </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d16825e44">Parameters </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Variation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d16825e38 ">
            <p style="margin-bottom:0;">Dimensional</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d16825e41 ">
            <p style="margin-bottom:0;">Sets a limit on the number of items with the same primary tags or item types
              that Personalization presents in recommendations. This variation is only
              available for products, articles, and blog posts.</p>
          </td>

          <td data-label="Parameters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d16825e44 ">
            <p> Item Limit—Select the maximum number of items to return.</p>
            <p style="margin-bottom:0;">Item Type—Select an item type to limit.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Variation" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d16825e38 ">
            <p style="margin-bottom:0;">Randomized</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d16825e41 ">
            <p style="margin-bottom:0;">Randomly varies the recommendations for each customer. All other recipe
              rules still apply, and boosted recommendations appear first.</p>
          </td>

          <td data-label="Parameters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d16825e44 ">
            <p style="margin-bottom:0;"> Shuffle randomization for users every—Select the amount of time to
              use in changing the randomization of recommendations.</p>
          </td>

        </tr>
      </tbody>
    </table>