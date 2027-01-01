---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef1c6cb0733ad621f0c81300d71b6a39f0e2a3b15593cca3474d57d579c40e37
title: MDP Amazon Vendor Central API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_amznvendor.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_amznvendor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d5746c03d08ac0c878c40f3739c05efa85951d9c8b06ffd0f3911cd6d91340a
description: Amazon Vendor Central is a web interface used by first-party sellers, such as direct manufacturers and distributors, for selling products directly to Amazon.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Amazon Vendor Central API Connector

Amazon Vendor Central is a web interface used by first-party sellers, such as direct manufacturers and distributors, for selling products directly to Amazon.

By connecting to the Amazon Vendor Central API, you get information about sales and traffic, consumer behavior, operations, and more. You can view both order and item-level data using the Amazon Standard Identification Number (ASIN) of the products. The data stream type is ecommerce, and data lagging is 1 day.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note Because of an Amazon limitation, you can fetch only the past 7 days of your data. After connecting your data to MDP, the API brings in data according to the set schedule, (the default is daily), and it accumulates in MDP.

More details about the Amazon Vendor Central API connector:

- The Amazon Vendor Central API connector brings in the ASIN product number as shown in Amazon Seller Central and maps it as ‘Product Key’ automatically.
- You can connect more than one marketplace to the connector, however you must create a separate data stream per each marketplace.
- Amazon sometimes requires your approval to share data with Marketing Cloud Intelligence Data Pipelines.
- Amazon Vendor Central allows you to query 7 days back of data. After you connect your data to MDP the API continues bringing in data according to the set cadence, which is automatically set to daily.
- Currently you can’t retrieve direct-fulfillment data with this connector; however a new connector is being developed to handle this use case. For more information, reach out to support.

- **[MDP Create an Amazon Vendor Central Data Stream](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_amznvendor_create.htm&release=264.0.0&type=5)**  
    Connect your Amazon Vendor Central data to Marketing Cloud Intelligence Data Pipelines.