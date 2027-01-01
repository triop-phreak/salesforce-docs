---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11f27b649048dada4c3eb25574476347ee78194dc16297c2b57ccc35e9702a72
title: B2C Commerce Einstein Recommenders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_recommenders.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f83294e68675edff88941bd534e6dbacf5f3c0ebaa67b907ac07c28481882068
description: A recommender is the B2C Commerce Einstein configuration that generates the list of recommended product IDs for a storefront page. Each has a unique name, one or more strategies, and optional rules.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce Einstein Recommenders

A recommender is the B2C Commerce Einstein configuration that generates the list of recommended product IDs for a storefront page. Each has a unique name, one or more strategies, and optional rules.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

After you deploy B2C Commerce Einstein, product details page (PDP) and recently viewed recommenders are available. Merchants can also create custom recommenders.

A recommender controls the algorithm that generates the list of product IDs, and it can change that list before the storefront receives it. The configuration has a unique name, one or more strategies, and optional rules. The name appears in Business Manager when you create a content slot configuration for the recommendations.

- **[B2C Commerce Einstein Recommender Types](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_types.htm&release=264.0.0&type=5)**  
    B2C Commerce Einstein has five recommender types. Each type determines whether the recommender needs an anchor, and which strategies you can use.
- **[Where to Place B2C Commerce Einstein Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommenders_where_to_place.htm&release=264.0.0&type=5)**  
    Find which B2C Commerce Einstein recommender types work on each storefront page, and which content slot type to use in Business Manager.
- **[Configure a B2C Commerce Einstein Recommender for Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_config_product_recommendation.htm&release=264.0.0&type=5)**  
    Create a B2C Commerce Einstein recommender in Einstein Configurator, choose its type and strategies, and add optional rules.