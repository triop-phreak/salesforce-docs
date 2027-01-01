---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08fc71e6d2d85979e6220995d2eeb119de2450c02c5f8f003d9d09369c8a43a4
title: Amazon Vendor Brand Analytics API Connector in Marketing Cloud Intelligence Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_amznbrand.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_amznbrand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f44d3d63c6b720aeaf34948403fc55c502bf5ee99a52a17e80d4ea0bd45706dc
description: First-party sellers, such as manufacturers and distributors, use the Amazon Vendor Central web interface for selling products directly to Amazon. Connecting to the Amazon Vendor Brand Analytics API gives you information about sales and traffic, consumer behavior, and operations.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Amazon Vendor Brand Analytics API Connector in Marketing Cloud Intelligence Data Pipelines

First-party sellers, such as manufacturers and distributors, use the Amazon Vendor Central web interface for selling products directly to Amazon. Connecting to the Amazon Vendor Brand Analytics API gives you information about sales and traffic, consumer behavior, and operations.

You can view both order and item-level data using products’ Amazon Standard Identification Number (ASIN). The data stream type is ecommerce, and data lagging is 1 day.

This API connector brings in consumer data, but if you want inventory data, see [Amazon Vendor Central Inventory API Connector](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_amznvendor.htm&release=264.0.0&type=5 "Amazon Vendor Central is a web interface used by first-party sellers, such as direct manufacturers and distributors, for selling products directly to Amazon.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note Because of an Amazon limitation, you can fetch only the past 7 days of your data. After connecting your data to Marketing Cloud Intelligence Data Pipelines, the API brings in data according to the set schedule. The default is daily, and it accumulates in Marketing Cloud Intelligence Data Pipelines.

More details about the Amazon Vendor Brand Analytics API connector:

- The connector brings in the product’s ASIN as shown in Amazon Seller Central and maps it as Product Key.
- You can connect more than one marketplace to the connector. However, you must create a separate data stream per marketplace.
- Amazon sometimes requires your approval to share data with Marketing Cloud Intelligence Data Pipelines.
- Amazon Vendor Central allows you to query only up to the past 7 days of data. After you connect your data to Marketing Cloud Intelligence Data Pipelines, the API continues bringing in data according to the specified cadence, which is by default is daily.

- **[Create an Amazon Vendor Brand Analytics Data Stream in Marketing Cloud Intelligence Data Pipelines](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_amznbrand_create.htm&release=264.0.0&type=5)**  
    Connect your Amazon Vendor Brand Analytics data to Marketing Cloud Intelligence Data Pipelines to pull in customer purchase data.

#### See Also

- [Video: Amazon Vendor Brand Analytics](https://salesforce.vidyard.com/watch/SdnpHoxAkh9Ra41hxaHaD1)