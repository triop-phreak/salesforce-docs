---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd8b9c7d6bfdefcc10475ea040262dd0b7f70fd4c72240e5b7a77dd488616959
title: Show Product Recommendations in Content Slots in B2C Commerce Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_slots_for_predictive_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_slots_for_predictive_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4959074d96588f027c6f53da7cd6e18b091e1aa28a96099b0e08515f2ab306aa
description: Create a slot configuration that points a content slot at a B2C Commerce Einstein recommender, so product recommendations appear in your storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Show Product Recommendations in Content Slots in B2C Commerce Einstein

Create a slot configuration that points a content slot at a B2C Commerce Einstein recommender, so product recommendations appear in your storefront.

Before you begin, make sure that a developer has added the slot to an Internet Store Markup Language (ISML) template, and that you've created a recommender in Einstein Configurator.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Product recommendations appear on storefront pages through content slots. Create a slot configuration that points the slot at a recommender. See [Manage and Create Slot Configurations in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_and_creating_content_slot_configurations.htm&release=264.0.0&type=5 "Salesforce B2C Commerce scans all templates to identify where slots have been defined. The resulting list appears on the Content Slots page.") for how to create and manage slot configurations.

In **Recommender**, select the recommender that you configured in Einstein Configurator. The recommender's strategies and rules determine which products appear on the page.

To show product recommendations in a content slot:

1. Click the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Online Marketing** | **Content Slots**.
2. Click the **slot name** link for the slot where you want recommendations to appear.
    
    For the slot type to use on each page, see [Where to Place B2C Commerce Einstein Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders_where_to_place.htm&release=264.0.0&type=5 "Find which B2C Commerce Einstein recommender types work on each storefront page, and which content slot type to use in Business Manager.").
3. To create a slot configuration, click **New**. To change one, click the slot configuration name.
4. Set the **Content Type** field to **Recommendation**.
5. Select a value for the **Recommender** field.
6. Select a rendering template in the `slots/recommendation` folder.
7. Click **Apply**.

To check the result, preview the slot in your storefront. For more information, see [Preview Global, Category, and Folder Slots in Storefront in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_previewing_global_and_category_slots_in_storefront.htm&release=264.0.0&type=5 "Preview global, category, and folder slots in your storefront to make sure they appear just the way you want.").

#### See Also

- [Where to Place B2C Commerce Einstein Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders_where_to_place.htm&release=264.0.0&type=5 "Find which B2C Commerce Einstein recommender types work on each storefront page, and which content slot type to use in Business Manager.")
- [Configure a B2C Commerce Einstein Recommender for Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_config_product_recommendation.htm&release=264.0.0&type=5 "Create a B2C Commerce Einstein recommender in Einstein Configurator, choose its type and strategies, and add optional rules.")