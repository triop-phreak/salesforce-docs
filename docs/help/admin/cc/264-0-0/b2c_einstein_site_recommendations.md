---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 366213595323a6c0d9e7e6e6d0ad5fc86bd9d3c01718618bbbd9744c5306d675
title: B2C Commerce Einstein Product Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_einstein_site_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_site_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 860ee55c1ef9929008461a4621e8ae573b9a1419777d2990e3c766b60f2d18b3
description: Use B2C Commerce Einstein to create recommenders that predict the most relevant products to promote to individual shoppers, and place them in storefront content slots.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Einstein Product Recommendations

Use B2C Commerce Einstein to create recommenders that predict the most relevant products to promote to individual shoppers, and place them in storefront content slots.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Product recommendations take the form of a list of product IDs. Before passing this list to your storefront, Einstein applies the recommenders you define in the Einstein Configurator tool. Each recommender can remove product IDs, change their order, and control which products appear, are hidden, are promoted, or are demoted.

When the storefront renders the final list of recommended products, they're in the optimal order that your rules define. Product recommendations render in a content slot. A developer defines the content slot in an Internet Store Markup Language (ISML) template. After the developer defines the content slot, you can create slot configurations for it. Your content slot configurations—whose **Content Type** is set to **Recommendation**—control which template renders the recommended products. They also control which business rules apply to the list of recommended product IDs.

This table describes the general steps to complete before you can use product recommendations, and indicates the role of the person who performs each step.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:69.96996996996997%">
        <col style="width:30.03003003003003%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218394e56">Step</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d218394e59">Who performs this step?</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d218394e56 ">Configure catalog and order feeds against your Production
            instance.</td>

          <td data-label="Who performs this step?" class="slds-cell-wrap" style="vertical-align:top;" headers="d218394e59 ">
            <p style="margin-bottom:0;">Administrator</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d218394e56 ">Configure recommenders by using the Einstein Configurator tool.</td>

          <td data-label="Who performs this step?" class="slds-cell-wrap" style="vertical-align:top;" headers="d218394e59 ">Merchant</td>

        </tr>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d218394e56 ">Modify ISML templates to create recommendation
            content slots and render product recommendations.</td>

          <td data-label="Who performs this step?" class="slds-cell-wrap" style="vertical-align:top;" headers="d218394e59 ">Developer</td>

        </tr>
        <tr class="">
          <td data-label="Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d218394e56 ">Configure content slots to control which template and recommender show the
            product recommendations.</td>

          <td data-label="Who performs this step?" class="slds-cell-wrap" style="vertical-align:top;" headers="d218394e59 ">Merchant</td>

        </tr>
      </tbody>
    </table>

- **[B2C Commerce Einstein Recommenders](https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders.htm&release=264.0.0&type=5)**  
    A recommender is the B2C Commerce Einstein configuration that generates the list of recommended product IDs for a storefront page. Each has a unique name, one or more strategies, and optional rules.
- **[B2C Commerce Einstein Recommender Strategies](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_strategies.htm&release=264.0.0&type=5)**  
    Strategies are the algorithms that generate a recommender's list of product IDs. Choose up to three, in priority order, so each one backfills the one before it.
- **[B2C Commerce Einstein Recommenders and Available Strategies](https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders_strategies_pairing.htm&release=264.0.0&type=5)**  
    Find the strategies available for each B2C Commerce Einstein recommender type, and the default primary and secondary strategies.
- **[Add Rules to a B2C Commerce Einstein Recommender](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_create_apply_rules.htm&release=264.0.0&type=5)**  
    Add a rule to a B2C Commerce Einstein recommender in Einstein Configurator to show, hide, promote, or demote products.
- **[Recommender Rule Actions, Fields, and Values](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_rule_options.htm&release=264.0.0&type=5)**  
    Describes the actions, fields, and field values for B2C Commerce Einstein recommender rules, and which recommenders support each field.
- **[Preview Recommender Output in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_recommender_output.htm&release=264.0.0&type=5)**  
    Preview the products that a B2C Commerce Einstein recommender returns for the anchors you specify.
- **[Manage Complete the Set Categories in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_cts_categories.htm&release=264.0.0&type=5)**  
    Use the Review Sets tab to manage all Einstein Complete the Set categories individually or use bulk enable or disable functions.
- **[Show Product Recommendations in Content Slots in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_slots_for_predictive_recommendations.htm&release=264.0.0&type=5)**  
    Create a slot configuration that points a content slot at a B2C Commerce Einstein recommender, so product recommendations appear in your storefront.
- **[Developer Considerations for B2C Commerce Einstein Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_dev_considerations_for_prod_recs.htm&release=264.0.0&type=5)**  
    In B2C Commerce Einstein, a Product to Product recommender uses the product the shopper views as its anchor. Developers can pass multiple product anchors from the cart, wish list, or order history.