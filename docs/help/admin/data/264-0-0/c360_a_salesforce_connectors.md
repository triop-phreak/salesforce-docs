---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3f883aad33a029661257a5a07083255c92198f0e2412d88c00c4caa2e0aa734
title: Salesforce Connectors for Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_salesforce_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c682489fbbd2120618e255eb0b764dd59379a63930da7cb61b6c41c2dc87fdd3
description: In Data Cloud, you can connect to other Salesforce data sources. Many of the connectors for these data sources have a starter data bundle to help you quickly set up a data stream. A starter data bundle is a Salesforce-defined data stream definition that includes mapping to the Data Cloud DMO structure. You can also customize a bundle. Some connectors offer multiple data bundle options.
products:
  - Data 360
release: "264"
---
# Salesforce Connectors for Data Cloud

In Data Cloud, you can connect to other Salesforce data sources. Many of the connectors for these data sources have a starter data bundle to help you quickly set up a data stream. A starter data bundle is a Salesforce-defined data stream definition that includes mapping to the Data Cloud DMO structure. You can also customize a bundle. Some connectors offer multiple data bundle options.

- **[B2C Commerce Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_commerce_cloud_connector.htm&release=264.0.0&type=5)**  
    Connect your B2C Commerce instance to a production site and create a B2C Commerce data stream. The data stream ingests all data from active production sites, both protected or unprotected. This connector is for production sites only. You can’t set up a B2C Commerce connector to test, sandbox, or non-live production site.
- **[Marketing Cloud Account Engagement Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_mcae_connector.htm&release=264.0.0&type=5)**  
    Ingest data from Account Engagement into Data 360 to drive calculated insights and build segments based on marketing asset engagement.
- **[Marketing Cloud Engagement Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_cloud_data_sources.htm&release=264.0.0&type=5)**  
    Connect Marketing Cloud Engagement to Data 360 using a starter data bundle or data extension.
- **[Marketing Cloud Personalization Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_interaction_studio_connector.htm&release=264.0.0&type=5)**  
    With Marketing Cloud Personalization (formerly Interaction Studio) data in Data 360, you can ingest user profiles and behavioral events to enrich the customer profile and increase personalization. The connector also lets you use Marketing Cloud Personalization as an activation target.
- **[Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector.htm&release=264.0.0&type=5)**  
    A standard Salesforce CRM connection establishes a connection between Data 360 and a Salesforce org, allowing Data 360 to ingest data from the connected org. Data 360 ingests data and sends back only data actions. This type of connection doesn’t share any data back to the connected org.
- **[Omnichannel Inventory Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_oci_connector.htm&release=264.0.0&type=5)**  
    In Data Cloud, you can establish a connection to Omnichannel Inventory using the provided connector. The connection process creates the data streams and maps the data source objects to the data model objects (DMO) and establishes DMO relationships.