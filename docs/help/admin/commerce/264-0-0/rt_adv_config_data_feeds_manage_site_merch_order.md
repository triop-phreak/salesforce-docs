---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c989c29667b46273c32b1723b0668365b5e7e5e9c0c0210c5d5a66d6dfbd5e9
title: Display the Site Merch Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_manage_site_merch_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_manage_site_merch_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41562fcd3f0a95e0a7b342d9dc32f7aef5fcc9733388fd30711416a40eee14b0
description: Point of Sale support two options for adding merchandising sort order to the product feed.
products:
  - Commerce
release: "264"
---
# Display the Site Merch Order

Point of Sale support two options for adding merchandising sort order to the product feed.

1. First option is you can add an additional column that defines the global rank order (integer) for each product. Search results in the app can be sorted by this rank value in ascending or descending order. Any products in the search result set that have identical rank orders will be ordered by relevance relative to each other. See ProductRank field in attached feed sample.
2. Second option is you can support category based ranking by including a field of comma-separated rank values with the number of rankings matching the number of categories that the product is assigned to. As an example, taking the categories of the first product in your latest product feed

Example of field mapping and expected format for the product feed fields:![A screenshot shows field mapping to product type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_site_merch_order1.png)![A screenshot shows field mapping to category sort order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_manage_site_merch_order2.png)