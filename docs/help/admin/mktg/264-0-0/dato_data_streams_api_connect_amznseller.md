---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13fdb4652d08d28d660981bb3d4e9c572d81b6b9c46fe090ddee1e4ec706df79
title: Amazon Seller Central API Connector in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_amznseller.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_amznseller.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b8ff275f081f86d4f3e12d52d12ccf156663972b454952c8cf70e9bd82c77c7
description: Amazon Seller Central is a web interface used by brands and merchants to market and sell their products directly to Amazon customers.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Amazon Seller Central API Connector in Marketing Cloud Intelligence

Amazon Seller Central is a web interface used by brands and merchants to market and sell their products directly to Amazon customers.

With the Amazon Seller Central API connector, you connect your advertising and ecommerce data to bring in sales data, such as inventory, pricing, orders, and performance analysis. This connector provides both order and item-level data using the SKU of the products. The data stream type is ecommerce, and data lagging is 1 day.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_important.png)

Important Due to Amazon’s new authentication process, you must re-authenticate all Amazon accounts once a year to ensure your data is up-to-date. For more information about this workflow, see [Amazon Authentication Workflow](https://developer-docs.amazon.com/sp-api/docs/selling-partner-appstore-authorization-workflow).

More details about the Amazon Seller Central API connector

- The Amazon Seller Central API connector brings in the ASIN product number as shown in Amazon Seller Central and maps it as ‘Product Key’ automatically.
- You can connect more than one marketplace to the connector, however you must create a separate data stream per each marketplace.
- Amazon sometimes requires your approval to share data with Marketing Cloud Intelligence.

- **[Create an Amazon Seller Central Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_amznseller_create.htm&release=264.0.0&type=5)**  
    Connect your advertising and ecommerce data to bring in sales data.