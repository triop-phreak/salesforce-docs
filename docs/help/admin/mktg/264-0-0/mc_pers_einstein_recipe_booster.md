---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc3e985c4e718d280c51a09c5ccde22bde9d2531f3c7ab3e25217cb3b6ea21b5
title: Boosters in Einstein Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_einstein_recipe_booster.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_booster.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af2c32e10c01b393e4df7ace658afc294429bf942798f2d4dc585ccdc21f0281
description: Include boosters in Einstein recipes to boost items matching a customer’s affinity in any recommendations Personalization presents.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Boosters in Einstein Recipes

Include boosters in Einstein recipes to boost items matching a customer’s affinity in any recommendations Personalization presents.

## Booster Parameters and Affinity Scores

When you include a booster in an Einstein Recipe, Personalization incorporates the customer's affinity score to boost items matching that affinity in the recommendations it presents. The affinity score is based on a customer’s interactions with your site, such as item views, items added to the cart, and items purchased. For example, if a customer has a preference for a particular category of item, Personalization shows items from that category first.

Each booster has three parameters that determine the affinity score.

 
| Parameter | Description |
| --- | --- |
| Weight | Affects how much to weight the selected booster in the recommendation. The slider has five positions (1–5) that act as multipliers when factoring the affinity score. |
| Lookback | The number of days to look back at a customer's history for the booster. For example, if a customer bought a product three months ago, and the lookback period is 30 days, Personalization doesn’t include that purchase when factoring the affinity score. |
| Threshold | Determines the point at which the customer has an affinity for the booster. The slider has six positions (0–5) that act as multipliers when factoring the affinity score. If the threshold is zero, any of the items the user has interacted with during the lookback period are available to boost. |

## Boosters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:23.397435897435898%">
          <col style="width:54.006410256410255%">
          <col style="width:22.596153846153847%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d45160e107">Booster </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d45160e110">Description </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d45160e113">Available When Recommending </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Authors</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the authors the
                customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Brand</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the brands the
                customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products, articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Category</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the categories the
                customer shows an interest in. This booster includes an option to boost a
                category hierarchy with decreasing magnitude. For example, if a category
                hierarchy is Women's|Dresses|Halter, Personalization also boosts items in
                the Women's|Dresses and Women's categories, but less than items in the
                full category.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products, articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Class</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the classes the
                customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Color</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the colors the
                customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Combination</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p>Combination boosters allow more specific items to return as
                recommendations than when boosting by item type. These boosters determine
                which items the customer has an affinity for, and only boosts items with
                the same combination of categories and tags. You can combine up to three
                item types. If an item doesn’t have a value for a specific item type,
                Personalization doesn’t boost it.</p>
              <p style="margin-bottom:0;">If a recipe has a category booster and a color booster, a customer who
                buys a red dress has an affinity for the color “red” and the category
                “dress.” So boosted recommendations are likely to be red, or dresses, but
                not necessarily red dresses. Because combination boosters only boost
                items with the specific combination of tags and categories,
                Personalization doesn’t boost red shoes and black dresses. As a result,
                those items are less likely to return as recommendations.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products, articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Content class</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the content classes
                the customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Department</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the departments the
                customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products, articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Gender</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the genders the
                customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Keyword</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the keywords the
                customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products, articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Product list</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to product lists the
                customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products, articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Related information</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">This booster boosts a specific item type, such as category, based on the
                selected anchor item. When boosting a category, there’s also an option to
                boost through a category hierarchy with decreasing magnitude (see the
                category booster).</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products, articles, blog posts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Store</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the stores the
                customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Booster" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e107 ">
              <p style="margin-bottom:0;">Style</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e110 ">
              <p style="margin-bottom:0;">Personalization assigns a higher affinity score to the styles the
                customer shows an interest in.</p>
            </td>

            <td data-label="Available When Recommending" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d45160e113 ">
              <p style="margin-bottom:0;">Products</p>
            </td>

          </tr>
        </tbody>
      </table>