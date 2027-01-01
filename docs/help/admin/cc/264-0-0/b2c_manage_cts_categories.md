---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0ffe821af8143bd9343be78ea278861aa1830fa14c1fcd1ef8418e69864aaf2
title: Manage Complete the Set Categories in B2C Commerce Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_manage_cts_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_manage_cts_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6e1c2ae3659c0bcddb243efe638b71916e5c5e84225f844dd30d8ee1a6ea6fc
description: Use the Review Sets tab to manage all Einstein Complete the Set categories individually or use bulk enable or disable functions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Complete the Set Categories in B2C Commerce Einstein

Use the Review Sets tab to manage all Einstein Complete the Set categories individually or use bulk enable or disable functions.

Before you begin, make sure that you have a Complete the Set recommender. To create one, see [Configure a B2C Commerce Einstein Recommender for Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_config_product_recommendation.htm&release=264.0.0&type=5 "Create a B2C Commerce Einstein recommender in Einstein Configurator, choose its type and strategies, and add optional rules.").

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The Review Sets tab in the Complete the Set recommender shows your Einstein-created sets. The sets are sorted by the primary categories that have the most recommendations.

For implementations that support many categories, it can be tedious and time consuming to enable and disable individual categories.

To turn on or turn off Einstein Complete the Set categories:

1. In a web browser, log in to the [Einstein Configurator](https://configurator.cquotient.com/) by using the credentials that your administrator gave you.
2. In the header, select your site.
3. Click the **Site Recommendations** tab.
4. Click a Complete the Set recommender.
    
    Einstein Configurator opens to the Complete the Set **General** tab.
5. Click the **Review Sets** tab.
6. (Optional) Click **Enable All** to turn on all Einstein Complete the Set categories, or **Disable All** to turn off all of them.
7. (Optional) Select **Enable** for an individual category to turn it on, or deselect it to turn it off.

To check the results, preview the Complete the Set recommender output. For more information, see [Preview Recommender Output in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_recommender_output.htm&release=264.0.0&type=5 "Preview the products that a B2C Commerce Einstein recommender returns for the anchors you specify.").

#### See Also

- [B2C Commerce Einstein Recommender Types](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_types.htm&release=264.0.0&type=5 "B2C Commerce Einstein has five recommender types. Each type determines whether the recommender needs an anchor, and which strategies you can use.")
- [Where to Place B2C Commerce Einstein Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders_where_to_place.htm&release=264.0.0&type=5 "Find which B2C Commerce Einstein recommender types work on each storefront page, and which content slot type to use in Business Manager.")