---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 543f0ff6c51c868ac44b1d9a6a55e4ed2e05fe18765635b31afe4233d5259c58
title: Einstein Recipe Ingredients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_einstein_recipe_ingredient.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_ingredient.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9d51d386b41bb8fdbbe005cd76bf2c0d2a4e445f2d29614721241ae228d1ca7
description: Ingredients form the core algorithm in Einstein Recipes. When Personalization creates recommendations for your customers, ingredients define the parameters for considering items in your catalog. Personalization then weights those items according to your customers’ behaviors and affinities. Exclusions, inclusions, boosters, and variations help refine the recommendations.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Einstein Recipe Ingredients

Ingredients form the core algorithm in Einstein Recipes. When Personalization creates recommendations for your customers, ingredients define the parameters for considering items in your catalog. Personalization then weights those items according to your customers’ behaviors and affinities. Exclusions, inclusions, boosters, and variations help refine the recommendations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:50%">
          <col style="width:30%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d8150e40">Ingredient</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8150e43">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d8150e46">
              <p style="margin-bottom:0;">
                <strong>Parameters</strong>
              </p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Ingredient" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e40 ">
              <p style="margin-bottom:0;">Any eligible item</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e43 ">
              <p style="margin-bottom:0;">Considers any eligible item as a recommendation. All built-in
                requirements still apply, such as products must have an explicit price,
                but any item can be a recommendation without special conditions. This
                ingredient doesn’t require an anchor item and follows any recipe
                exclusions. Weight isn't adjustable for this ingredient because it’s the
                fallback ingredient for other ingredients in the recipe.</p>
            </td>

            <td data-label="Parameters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e46 ">
              <p style="margin-bottom:0;">None.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ingredient" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e40 ">
              <p style="margin-bottom:0;">Co-Browse</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e43 ">
              <p>This ingredient considers items and content that customers browsed with
                the anchor item at least 10 times during the specified lookback period. </p>
              <p>For example, if Article A is the anchor item and customers browse Article
                B with Article A hundreds of times during the lookback period,
                Personalization recommends Article B when customers browse Article A.</p>
              <p style="margin-bottom:0;">However, if article C is the anchor item and customers browse Article C
                with Article A only nine times during the lookback period,
                Personalization doesn’t recommend Article C when customers browse Article
                A. </p>
            </td>

            <td data-label="Parameters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e46 ">
              <p>Weight—Select how to weight this ingredient against others in the
                same recipe.</p>
              <p>Lookback—Enter the number of days to look back in the history of a
                customer’s views and purchases.To look at today only, enter a value of 0.
                Specify up to a maximum number of <em><u>n</u></em> days (the maximum allowed in the Einstein Recipe tool).</p>
              <p>Anchor—Select an option to further define the anchor item: On
                page, In cart, Last purchased, From explicit selection, Recent purchases,
                Recent views, or Recently spent time viewing.</p>
              <p style="margin-bottom:0;">Min. View Time—Enter the number of seconds that a customer must
                view an item to establish their interest in it. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ingredient" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e40 ">
              <p style="margin-bottom:0;">Co-Buy</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e43 ">
              <p>This ingredient considers items and content that customers purchased or
                downloaded along with the anchor item at least five times during the
                specified lookback period.</p>
              <p>For example, if a red shirt is the anchor item and customers purchase it
                with red socks hundreds of times during the lookback period,
                Personalization recommends red socks when customers view or add the red
                shirt to the cart.</p>
              <p style="margin-bottom:0;">However, if customers purchase the red shirt with a specific pair of
                jeans only four times during the lookback period, Personalization doesn’t
                recommend the jeans when customers view or add the red shirt to the cart.
              </p>
            </td>

            <td data-label="Parameters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e46 ">
              <p>Weight—Select how to weight this ingredient against others in the
                same recipe.</p>
              <p>Lookback—Enter the number of days to look back in the history of a
                customer’s views and purchases. To look at today only, enter a value of
                0. Specify up to a maximum number of <em><u>n</u></em> days (the maximum allowed in the Einstein Recipe tool).</p>
              <p>Anchor—Select an option to further define the anchor item: On
                page, In cart, Last purchased, From explicit selection, Recent purchases,
                Recent views, or Recently spent time viewing.</p>
              <p style="margin-bottom:0;">Require Purchases in Same Basket—Recommends items that customers
                buy together in a single purchase.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ingredient" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e40 ">
              <p style="margin-bottom:0;">Collaborative filtering</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e43 ">
              <p>This ingredient considers recommendations based on a customer's
                affinities during their browsing and purchasing.</p>
              <p style="margin-bottom:0;">Collaborative filtering recommends content and products based on a given
                customer's cluster, which is defined by their behavior and interests.
                Basically, a customer sees products or content based on a "people like
                me" algorithm.</p>
            </td>

            <td data-label="Parameters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e46 ">
              <p>Weight—Select how to weight this ingredient against others in the
                same recipe.</p>
              <p>Lookback—Enter the number of days to look back in the history of a
                customer’s views and purchases. To look at today only, enter a value of
                0. Specify up to a maximum number of <em><u>n</u></em> days (the maximum allowed in the Einstein Recipe tool).</p>
              <p style="margin-bottom:0;">Skip serving trending fallback recs for users with no
                activity—Select this option so that Personalization doesn’t
                recommend trending items when a customer has no activity.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ingredient" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e40 ">
              <p style="margin-bottom:0;">Most recently published</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e43 ">
              <p style="margin-bottom:0;">This ingredient uses the published dates from the catalog to prioritize
                items you’ve recently added to your site. </p>
            </td>

            <td data-label="Parameters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e46 ">
              <p>Weight—Select how to weight this ingredient against others in the
                same recipe.</p>
              <p>Decay Age—Enter the length of time to consider an item as a new
                item. You can relate this setting to how often you introduce new
                products. For example, to promote products introduced in the past 10
                days, set the decay age to 240 hours.</p>
              <p style="margin-bottom:0;">Relevancy Retained—Enter a percentage (from 10% to 95%) to
                indicate how to score items as they reach their decay age. For example,
                if you enter 80%, items that reach the decay age are 80% less relevant
                than items that haven’t reached the decay age.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ingredient" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e40 ">
              <p style="margin-bottom:0;">Similar items</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e43 ">
              <p>This ingredient considers content or items that:</p>
              <ul>
                <li>Are similar in name or description to the anchor item</li>

                <li>Are in the same category as the anchor item</li>

                <li>Have the same tag as the anchor item</li>

              </ul>
            </td>

            <td data-label="Parameters" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e46 ">
              <p>Weight—Select how to weight this ingredient against others in the
                same recipe.</p>
              <p>Anchor—Select an option to further define the anchor item: On
                page, In cart, Last purchased, From explicit selection, Recent purchases,
                Recent views, or Recently spent time viewing.</p>
              <p style="margin-bottom:0;">Include Results Matching—Select options to limit the
                recommendations that return: Name, Description, Categories, Tags.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ingredient" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e40 ">
              <p style="margin-bottom:0;">SmartBundle</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e43 ">
              <p>This ingredient considers items from SmartBundle relationships that
                customers bought together in the same cart. The ingredient only considers
                items or content viewed a minimum of 2 times with the anchor item or
                content for the lookback period.</p>
              <p style="margin-bottom:0;">To use the SmartBundle ingredient, <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_einstein_recipe_smartbundle_relationship_define.htm&amp;release=264.0.0&amp;type=5" title="Define SmartBundle relationships to associate categories with one another in your catalog. You can use SmartBundle relationships as ingredients in Einstein Recipes to recommend additional items to your customers. The SmartBundle ingredient considers items from SmartBundle-related categories that customers bought together in the same cart.">Define a SmartBundle Relationship</a>.</p>
            </td>

            <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e46 ">
              <p>Weight—Select how to weight this ingredient against others in the
                same recipe.</p>
              <p>Lookback—Enter the number of days to look back in the history of a
                customer’s views and purchases. To look at today only, enter a value of
                0. Specify up to a maximum number of <em><u>n</u></em> days (the maximum allowed in the Einstein Recipe tool).</p>
              <p style="margin-bottom:0;">Anchor—Select an option to further define the anchor item: On
                page, In cart, Last purchased, From explicit selection, Recent purchases,
                Recent views, or Recently spent time viewing.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ingredient" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e40 ">
              <p style="margin-bottom:0;">Soon to expire</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e43 ">
              <p>This ingredient uses the catalog expiration date to prioritize items with
                an upcoming expiration. </p>
              <p style="margin-bottom:0;">If a recipe only has this ingredient, Personalization presents the
                products with the closest expiration dates first. </p>
            </td>

            <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e46 ">
              <p>Weight—Select how to weight this ingredient against others in the
                same recipe.</p>
              <p>Decay Age—Enter the length of time to consider an item as a new
                item. You can relate this setting to how often you introduce new
                products. For example, to promote products introduced in the past 10
                days, set the decay age to 240 hours.</p>
              <p style="margin-bottom:0;">Relevancy Retained—Enter a percentage (from 10% to 95%) to
                indicate how to score items as they reach their decay age. For example,
                if you enter 80%, items that reach the decay age are 80% less relevant
                than items that haven’t reached the decay age.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ingredient" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e40 ">
              <p style="margin-bottom:0;">Static relationship</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e43 ">
              <p>This ingredient uses the static relationships you define to recommend
                other products. After you associate products with each other in a static
                relationship, Personalization can recommend products according to those
                relationships. This ingredient is available only if you have Static
                Relationships enabled for your account, and you’re tracking products on
                the dataset.</p>
              <p style="margin-bottom:0;">To use the Static Relationships ingredient, <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_static_relationship_define.htm&amp;release=264.0.0&amp;type=5" title="Define static relationships to associate products with one another in your catalog. You can use static relationships as ingredients in Einstein Recipes to help determine which additional related products to recommend to your customers.">Define Static Relationships</a>.</p>
            </td>

            <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e46 ">
              <p>Weight—Select how to weight this ingredient against others in the
                same recipe.</p>
              <p>Anchor—Select an option to further define the anchor item: On
                page, In cart, Last purchased, From explicit selection, Recent purchases,
                Recent views, or Recently spent time viewing.</p>
              <p style="margin-bottom:0;">Relationship Type—Select the type of static relationship to use
                when recommending products related to the anchor item.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Ingredient" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d8150e40 ">
              <p style="margin-bottom:0;">Trending</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e43 ">
              <p style="margin-bottom:0;">This ingredient recommends products or content trending on your site
                during the past 24 hours, and orders them according to your
                selection.</p>
            </td>

            <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d8150e46 ">
              <p>Weight—Select how to weight this ingredient against others in the
                same recipe.</p>
              <p>Order by—Select how you want to order the trending items within
                the list of recommendations:</p>
              <ul>
                <li>Most revenue generated</li>

                <li>Most time spent viewing</li>

                <li>Most purchased</li>

                <li>Most viewed</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>