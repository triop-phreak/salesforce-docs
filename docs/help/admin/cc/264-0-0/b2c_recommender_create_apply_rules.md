---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b40eddd2191536b83a8c5ff64aab94b004743cbbe1bdacc9ac7d6426d68b917b
title: Add Rules to a B2C Commerce Einstein Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_recommender_create_apply_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_create_apply_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c57ee1e3f0354d6c5919f860fe5b894c446c349b9687321c1359e613247bb68
description: Add a rule to a B2C Commerce Einstein recommender in Einstein Configurator to show, hide, promote, or demote products.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Add Rules to a B2C Commerce Einstein Recommender

Add a rule to a B2C Commerce Einstein recommender in Einstein Configurator to show, hide, promote, or demote products.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A rule changes the list of recommended product IDs before B2C Commerce Einstein sends that list to the storefront. You can add up to 30 rules to a recommender. You aren't required to define rules, and many configured recommenders use none. If you add no rules, B2C Commerce Einstein sends the product IDs in the order the strategy returned them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Configuring too many restrictive rules can constrain the recommender results.

When B2C Commerce Einstein applies a rule, it checks each product in the list of IDs returned by the strategy or strategies, and compares the product's field value to the values specified in the rule. If the product's field value matches a specified value, the action applies.

To create and apply a rule:

1. In a web browser, log in to the [Einstein Configurator](https://configurator.cquotient.com/) by using the credentials that your administrator gave you.
2. In the header, select your site.
3. Click the **Site Recommendations** tab.
4. Click an existing recommender.
5. Click the **Rules** tab.
6. Click **Add Rule**.
    
    A new row appears in the rules table.
7. Select the action, field, and field values.
    
    For a Product to Product recommender, also select an anchor field and an anchor value. You don't select an anchor value if the anchor field is Any Product. For more information, see [Recommender Rule Actions, Fields, and Values](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_rule_options.htm&release=264.0.0&type=5 "Describes the actions, fields, and field values for B2C Commerce Einstein recommender rules, and which recommenders support each field.").
8. To save the configuration, click **Save** in the upper-right corner of the page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note If you click **Cancel** or leave the configuration page, Einstein Configurator discards your changes.

#### See Also

- [Configure a B2C Commerce Einstein Recommender for Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_config_product_recommendation.htm&release=264.0.0&type=5 "Create a B2C Commerce Einstein recommender in Einstein Configurator, choose its type and strategies, and add optional rules.")
- [Preview Recommender Output in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_recommender_output.htm&release=264.0.0&type=5 "Preview the products that a B2C Commerce Einstein recommender returns for the anchors you specify.")