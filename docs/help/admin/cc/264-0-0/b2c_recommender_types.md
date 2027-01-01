---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51fb6a6df49594ba565dd7f106fa48f1b458cb85c854fa514db3f18d44f75966
title: B2C Commerce Einstein Recommender Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_recommender_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4c9eac910d2905be7b80b8da8258f64706246fdba88c88de198dd487f3b4437
description: B2C Commerce Einstein has five recommender types. Each type determines whether the recommender needs an anchor, and which strategies you can use.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Einstein Recommender Types

B2C Commerce Einstein has five recommender types. Each type determines whether the recommender needs an anchor, and which strategies you can use.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Each recommender configuration is one of five recommender types. The recommender type determines which _strategies_ are available when you configure the recommender. An anchor gives Einstein context about the page where the recommender applies.

As an example, a recommender type of _Product to Product_ needs the product ID of the page that the shopper is viewing. The storefront sends this ID to Einstein as context. Einstein uses this context to recommend products based on the product that the shopper is viewing.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:32.21476510067114%">
        <col style="width:22.371364653243848%">
        <col style="width:45.41387024608501%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212071e55">Recommender Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212071e58">Anchor</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d212071e61">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Recommender Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e55 ">Product to Product</td>

          <td data-label="Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e58 ">product ID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e61 ">
            <p>Given a specific product, analyze the product's similarity to other products
              or the viewing or purchasing behavior of other customers to generate
              recommendations.</p>
            <p>Storefronts typically place product-to-product recommendations on the:</p><a name="b2c_recommender_types__ul_v3h_1hy_cmb"><!-- --></a>
            <ul id="b2c_recommender_types__ul_v3h_1hy_cmb">
              <li>Product details page (PDP)</li>

              <li>Cart</li>

              <li>Mini-cart</li>

              <li>Wish list</li>

              <li>Checkout</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Recommender Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e55 ">Products in All Categories</td>

          <td data-label="Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e58 ">none</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e61 ">
            <p>Generate recommendations across all categories.</p>
            <p>Storefronts typically place products-in-all-categories recommendations on
              the:</p><a name="b2c_recommender_types__ul_gkm_jhy_cmb"><!-- --></a>
            <ul id="b2c_recommender_types__ul_gkm_jhy_cmb">
              <li>Home page</li>

              <li>My Account page</li>

              <li>My Recommendations page</li>

              <li>Cart</li>

              <li>Checkout</li>

              <li>Wish list</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Recommender Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e55 ">Products in a Category</td>

          <td data-label="Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e58 ">category ID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e61 ">
            <p>Given a specific category, generate recommendations for products that are in
              the category.</p>
            <p style="margin-bottom:0;">Storefronts typically place products-in-a-category recommendations on the
              category page.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Recommender Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e55 ">Recently Viewed</td>

          <td data-label="Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e58 ">none</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e61 ">
            <p>Generate recommendations by including products that the customer recently
              viewed.</p>
            <p style="margin-bottom:0;">Storefronts can place recently viewed recommendations on any page.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Recommender Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e55 ">Complete the Set</td>

          <td data-label="Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e58 ">product ID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d212071e61 ">Recommends complementary items for apparel sets, home furnishings, and
            cosmetic and beauty products.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Where to Place B2C Commerce Einstein Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders_where_to_place.htm&release=264.0.0&type=5 "Find which B2C Commerce Einstein recommender types work on each storefront page, and which content slot type to use in Business Manager.")
- [B2C Commerce Einstein Recommenders and Available Strategies](https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders_strategies_pairing.htm&release=264.0.0&type=5 "Find the strategies available for each B2C Commerce Einstein recommender type, and the default primary and secondary strategies.")
- [Configure a B2C Commerce Einstein Recommender for Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_config_product_recommendation.htm&release=264.0.0&type=5 "Create a B2C Commerce Einstein recommender in Einstein Configurator, choose its type and strategies, and add optional rules.")