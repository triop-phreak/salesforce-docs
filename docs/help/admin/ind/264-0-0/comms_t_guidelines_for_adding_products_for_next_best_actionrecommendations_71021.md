---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 913e755d728346e22f4bbcc9555bcc331d7106af3a57b3cb462ece8928e39d89
title: Guidelines for Adding Products for Next Best Action Recommendations (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_guidelines_for_adding_products_for_next_best_actionrecommendations_71021.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_guidelines_for_adding_products_for_next_best_actionrecommendations_71021.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ab640230f534c303041a5f0825937ac5b73d76a9935f28e61c5b52c9f16cf9c
description: You can add products that you want to offer as next best action recommendations. While a few sample products are provided in your Multiplay Subscription Management org by default, the products that you add as recommendations can be defined as per your own business requirements. Here are some suggestions and guidelines to consider when you add products to be used as recommendations in the Next Best Action section.
products:
  - Communications
release: "264"
---
# Guidelines for Adding Products for Next Best Action Recommendations (Managed Package)

You can add products that you want to offer as next best action recommendations. While a few sample products are provided in your Multiplay Subscription Management org by default, the products that you add as recommendations can be defined as per your own business requirements. Here are some suggestions and guidelines to consider when you add products to be used as recommendations in the Next Best Action section.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- Salient Features
    
    Consider the fields that you would like to specify as salient features of your products. The next best action recommendations that we provide have the following fields specified as salient features:
    
    - Main Feature Term in Days
    - Main Feature Unit of Measure
    - Main Feature Quantity
    
    However, for the products that you want to offer as recommendations, these might not be the most suitable salient features. Consider which features you want to use to search and filter products by. Salient features depend on the type of product that you're considering. For example, you might want to search for products with a low monthly cost rather than term in days.
- Product Catalog
    
    For any recommendation that is catalog driven, consider whether you would like to use the existing product catalog for your recommendations, or whether you would like your products to be in a separate product catalog. If you want your recommendation products to be used in the default add-on or top-up OmniScripts, you can use the default NBA Recommendation product catalog that is used for the sample recommendation products.
- Strategy and Product Type
    
    Consider the factors that are used by your next best action strategy to search for the most relevant products. By default, the strategy considers the following values:
    
    - Churn
    - Last 30 Days Usage GB
    - Last 30 Days Data Spend
    
    Based on these values, if any of the next best action criteria are met, the strategy searches for recommendations of either of the following types:
    
    - Lock-in Add On
    - Retention Add On
    - Retention Top Up
    
    You can use these default types or create a new product type for your recommendation products. To ensure that new products are surfaced by the strategy, specify the relevant type of the product in the product catalog and ensure that there is a corresponding condition for the product type in the strategy.