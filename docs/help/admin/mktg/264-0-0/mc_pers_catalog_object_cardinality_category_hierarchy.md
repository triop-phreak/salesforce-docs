---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25d71e6bfff8574f94389cb3f02618382dfa0f0560ba563e5da56bca3e070b29
title: Cardinality and Category Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_catalog_object_cardinality_category_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object_cardinality_category_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3bd1f842b4609faac01d921d659ed10a466c243bc76307d89145799846f9a1fc
description: With Marketing Cloud Personalization, you can build category hierarchy using either the Category ETL or the Sitemap/Event API. Before building your category hierarchy, choose how you want to configure category cardinality. Then choose which build approach best suits your business needs.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Cardinality and Category Hierarchy

With Marketing Cloud Personalization, you can build category hierarchy using either the Category ETL or the Sitemap/Event API. Before building your category hierarchy, choose how you want to configure category cardinality. Then choose which build approach best suits your business needs.

- **[Category Cardinality Options](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object_cardinality.htm&release=264.0.0&type=5)**  
    Before building your category hierarchy, determine which category cardinality you want to use: one per item or many per item. You choose the cardinality in the Category catalog object. The Category catalog object plays a key role in category assignment and tracking statistics.
- **[Choose Category Cardinality](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object_cardinality_choose.htm&release=264.0.0&type=5)**  
    Before building your category hierarchy, select which category cardinality you want to use: one per item or many per item.
- **[Build Category Hierarchy Using the Category ETL](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object_category_etl_hierarchy.htm&release=264.0.0&type=5)**  
    Using the Category ETL to build category hierarchy, along with the Category ID Path framework, results in a hierarchy with a many-per-item category cardinality.
- **[Build Category Hierarchy Using the Sitemap/Event API](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_catalog_object_sitemap_event_api_hierarchy.htm&release=264.0.0&type=5)**  
    Using the Sitemap/Event API to build category hierarchy with a many-per-item category cardinality results in a pipe-delimited category structure that is separate from the idPath framework used by the category ETL.