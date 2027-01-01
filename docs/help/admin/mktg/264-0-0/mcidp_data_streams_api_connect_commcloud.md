---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0963c0aa0b617cd5160432d8c93f361a70acab03697bc09e8ab583256e044bc4
title: Marketing Cloud Intelligence Data Pipelines Connector for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_commcloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_commcloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af5e23d192af4b4a2b51bc0bfde7319ce8a46ea00639360e36f3ece7a9833910
description: Use the Marketing Cloud Intelligence Data Pipelines Connector for B2C Commerce to pull aggregated orders or product-level data from your B2C Commerce site. B2C Commerce gathers data from your realm and configures it into logical datasets called dashboards.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Marketing Cloud Intelligence Data Pipelines Connector for B2C Commerce

Use the Marketing Cloud Intelligence Data Pipelines Connector for B2C Commerce to pull aggregated orders or product-level data from your B2C Commerce site. B2C Commerce gathers data from your realm and configures it into logical datasets called dashboards.

By connecting Marketing Cloud Intelligence Data Pipelines to B2C Commerce Cloud, you can import your B2C Commerce data into Intelligence Data Pipelines and create custom views. You can analyze order and product data to gain insights into business performance details and product performance. For example, find out how many orders were placed during a promotion, or identify the top-three order channels used by registered shoppers.

The Marketing Cloud Intelligence Data Pipelines Connector for B2C Commerce data stream type is ecommerce, and data lagging is one day.

- **[Create an API Data Stream Using the Marketing Cloud Intelligence Data Pipelines Connector for B2C Commerce](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_commcloud_create.htm&release=264.0.0&type=5)**  
    Create an API data steam to connect your Commerce Cloud site data to Marketing Cloud Intelligence Data Pipelines. You can bring in either product-level or order-level data. Product-level data includes revenue generated for each product (SKU) according to the date range. Order-level data is aggregated order revenue over time without the details of specific products.