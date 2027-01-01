---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b629ae285c73c9d34ad043984da473a751493c10c257a6d3417b45852bf5a65
title: Configure Data 360 Insights for Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20d0542f1d4376f9e486ef4ca50df24d220dd5d3a9921a06a7f62062392a7b61
description: You can configure Data 360 insights to define and calculate multidimensional metrics for use by Salesforce Personalization. Using insights, you can define specialized metrics to provide more in-depth views into customer activity, better understand site or app interaction, or gauge customer satisfaction.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Data 360 Insights for Personalization

You can configure Data 360 insights to define and calculate multidimensional metrics for use by Salesforce Personalization. Using insights, you can define specialized metrics to provide more in-depth views into customer activity, better understand site or app interaction, or gauge customer satisfaction.

- **[Using Data 360 Insights with Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_insights_using.htm&release=264.0.0&type=5)**  
    You can use any Data 360 insight type with Salesforce Personalization. After you configure the insight types, you add them to data graphs that Personalization uses when making decisions or filtering personalized recommendation content.
- **[Calculated Insight DMO Name and Field Requirements](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_insights_dmo_name_field_reqs.htm&release=264.0.0&type=5)**  
    How you name calculated insight DMOs and their field references depends on the data space that you configure them in. If you configure an insight in the default data space, prepend all DMO names and DMO fields with ssot\_\_. If you’re configuring an insight in a non-default data space, prepend all DMO names and DMO fields with {prefix}\_\_.
- **[Configure a Real-Time Insight for Individual Interactions (Example)](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_ci_individual_interactions_count.htm&release=264.0.0&type=5)**  
    The Individual Interactions Count real-time insight provides the number of events associated with a unified profile. You use the Visual Builder to create a real-time insight.
- **[Configure the Top Sellers Standard Insight for Rule-Based Recommenders](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_ci_standard_product_sales.htm&release=264.0.0&type=5)**  
    Salesforce Personalization enables you to generate recommendations using controlled business logic. Using a rule-based recommender, you can provide recommendations for top selling, most viewed, co-bought, or co-browsed products, and much more. To rank and sort recommendable content, rule-based recommendations rely on inputs from calculated insights that you add to the item data graph.