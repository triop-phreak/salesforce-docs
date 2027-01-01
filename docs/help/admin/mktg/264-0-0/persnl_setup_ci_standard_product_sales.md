---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e45a98feb2be987ef027be90e9b4ed8f02c72ce82f946d7158be2ae79cb5c96
title: Configure the Top Sellers Standard Insight for Rule-Based Recommenders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_ci_standard_product_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_ci_standard_product_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f4ff6f60875b6042832df7af3c5762624b2b70a36bc48fb0ebd2e28ef6de124
description: Salesforce Personalization enables you to generate recommendations using controlled business logic. Using a rule-based recommender, you can provide recommendations for top selling, most viewed, co-bought, or co-browsed products, and much more. To rank and sort recommendable content, rule-based recommendations rely on inputs from calculated insights that you add to the item data graph.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure the Top Sellers Standard Insight for Rule-Based Recommenders

Salesforce Personalization enables you to generate recommendations using controlled business logic. Using a rule-based recommender, you can provide recommendations for top selling, most viewed, co-bought, or co-browsed products, and much more. To rank and sort recommendable content, rule-based recommendations rely on inputs from calculated insights that you add to the item data graph.

We’ve provided some SQL expressions that you can use when creating insights.

1. Use the instructions in [Create a Calculated Insight Using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&language=en_US) to create the insight.
2. For a top selling configuration, create the insight using the SQL expression in the [Product Top Sellers Standard Insight](https://help.salesforce.com/s/articleView?id=mktg.persnl_references_product_sales_standard_ci_ref.htm&release=264.0.0&type=5 "This insight calculates the sum of products that have been sold. Salesforce Personalization uses the output from this insight to create a list of top-selling products. The Maximize Revenue objective-based recommender requires the provided SQL code in the calculated insight.") reference.
    
    You can also add the sample SQL code provided in the reference to other insights that you plan to use, and add them to an item data graph.