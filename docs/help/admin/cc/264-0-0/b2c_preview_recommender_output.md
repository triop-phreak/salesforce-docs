---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dea9af3b74a46600345bd2056cccd0fe0ab7fad13cfdbbd60d21129dd35d3980
title: Preview Recommender Output in B2C Commerce Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_preview_recommender_output.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_preview_recommender_output.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e44513fb35e12734f32b466fbea30c7b12c37733955e0cb8312e07714d531ca9
description: Preview the products that a B2C Commerce Einstein recommender returns for the anchors you specify.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Preview Recommender Output in B2C Commerce Einstein

Preview the products that a B2C Commerce Einstein recommender returns for the anchors you specify.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

When a shopper views a specific product on your storefront, the system automatically passes certain anchors, or information about a product or product category, to B2C Commerce Einstein. Depending on the recommender type that you want to preview, you sometimes must specify product anchors, a product name or product ID, or category anchors, the product category, to preview output.

In the Preview tab, when you specify anchors, the preview simulates shopper activity or selections on your site. Einstein uses this information to generate a preview of the recommendations a shopper sees, based on the anchor information you provide.

To preview a recommender's output:

1. In a web browser, log in to the [Einstein Configurator](https://configurator.cquotient.com/) by using the credentials that your administrator gave you.
2. In the header, select your site.
3. Click the **Site Recommendations** tab.
4. In the table, click a recommender to select it.
    
    The page for that recommender opens.
5. Click the **Preview** tab.
6. For certain recommenders, specify the anchors in this table:
    
     
    | Recommender | Specify |
    | --- | --- |
    | Product to Product | One or more products in **Choose Product** (a product name or ID). |
    | Products in a Category | One or more categories in **Choose Category** (category IDs). |
    | Complete the Set | One or more products in **Choose Product** (a product name or ID). |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Other recommenders don't require an anchor to preview recommender output.
7. Click **Go**.
    
    The page shows any products returned by the recommender.

When the output looks right, add the recommender to a content slot in Business Manager. For more information, see [Show Product Recommendations in Content Slots in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_slots_for_predictive_recommendations.htm&release=264.0.0&type=5 "Create a slot configuration that points a content slot at a B2C Commerce Einstein recommender, so product recommendations appear in your storefront.").

#### See Also

- [Configure a B2C Commerce Einstein Recommender for Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_config_product_recommendation.htm&release=264.0.0&type=5 "Create a B2C Commerce Einstein recommender in Einstein Configurator, choose its type and strategies, and add optional rules.")
- [Add Rules to a B2C Commerce Einstein Recommender](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_create_apply_rules.htm&release=264.0.0&type=5 "Add a rule to a B2C Commerce Einstein recommender in Einstein Configurator to show, hide, promote, or demote products.")