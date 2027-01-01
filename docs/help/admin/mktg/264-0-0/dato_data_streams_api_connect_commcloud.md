---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9235594f99f896da8302da757d936b7f8dbe8126dfa031fb0151fc35aaeb274
title: Marketing Cloud Intelligence Connector for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_commcloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_commcloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d5f72d039125f35f142b447cb11691e7f721060700bfefef05797baecb8f351
description: Use the Marketing Cloud Intelligence Connector for B2C Commerce to pull aggregated orders or product-level data from your B2C Commerce site. B2C Commerce gathers data from your realm and configures it into logical datasets called dashboards.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Marketing Cloud Intelligence Connector for B2C Commerce

Use the Marketing Cloud Intelligence Connector for B2C Commerce to pull aggregated orders or product-level data from your B2C Commerce site. B2C Commerce gathers data from your realm and configures it into logical datasets called dashboards.

By connecting Marketing Cloud Intelligence to B2C Commerce Cloud, you can import your B2C Commerce data into Intelligence and create custom views. You can analyze order and product data to gain insights into business performance details and product performance. For example, find out how many orders were placed during a promotion, or identify the top-three order channels used by registered shoppers.

The Marketing Cloud Intelligence Connector for B2C Commerce data stream type is ecommerce, and data lagging is one day.

- **[Create an API Data Stream Using the Marketing Cloud Intelligence Connector for B2C Commerce](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_commcloud_create.htm&release=264.0.0&type=5)**  
    Create an API data steam to connect your Commerce Cloud site data to Marketing Cloud Intelligence. You can bring in either product-level or order-level data. Product-level data includes revenue generated for each product (SKU) according to the date range. Order-level data is aggregated order revenue over time without the details of specific products.