---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0122bdff20bf3f9e70fe1b67d75952a4c76553914cd09e7896a40e97994de46
title: Data Sources in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1bf20848eb69a63aff60fc5295220d75ea8d9889cd33806e1c192b66b8befa7
description: Data sources are ingested into or connected to Data 360 in different ways with specific requirements and steps that an admin configures before creating a data stream.
products:
  - Data 360
release: "264"
---
# Data Sources in Data 360

Data sources are ingested into or connected to Data 360 in different ways with specific requirements and steps that an admin configures before creating a data stream.

A data source can be a Salesforce connector, such as the Marketing Cloud Engagement connector or CRM connector. Salesforce connectors offer starter data bundles that pre-define objects and mappings to help you quickly set up a data stream.

Other services are available to connect data sources using SDKs and through the Ingestion API. You can also expand your data source possibilities using the MuleSoft Anypoint Connector or one of our third-party integrations. New connectors are added regularly to expand what data can be ingested into Data 360, providing more value when unifying your data.

- **[Salesforce Connectors for Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_connectors.htm&release=264.0.0&type=5)**  
    In Data Cloud, you can connect to other Salesforce data sources. Many of the connectors for these data sources have a starter data bundle to help you quickly set up a data stream. A starter data bundle is a Salesforce-defined data stream definition that includes mapping to the Data Cloud DMO structure. You can also customize a bundle. Some connectors offer multiple data bundle options.
- **[Data Cloud One](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one.htm&release=264.0.0&type=5)**  
    Streamline multi-org architecture and simplify Data 360 access with Data Cloud One. Data Cloud One allows users of connected companion orgs to access data and Data 360 features from one unified Data 360 home org.
- **[Web and Mobile App Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_web_mobile_app_connector.htm&release=264.0.0&type=5)**  
    Connect your web and mobile apps to Data Cloud to collect customer engagement data. This data helps you customize messages, create automations, or support AI projects. After it’s connected, set up data streams to ingest your data into Data Cloud, allowing you to access and query this data for various uses.
- **[Zero Copy Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&release=264.0.0&type=5)**  
    The Data 360 zero copy data federation is the process of querying data from multiple, physically distinct data sources. This approch allows users to treat disparate systems as a single logical system, called a federation, while maintaining the autonomy of each system. Importantly, data federation avoids duplicating data across system boundaries.