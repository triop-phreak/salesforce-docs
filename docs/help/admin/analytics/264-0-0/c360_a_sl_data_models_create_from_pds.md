---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d253c798f9dcb1cdee8300da3527c582866ac378ac6d6c1ff357906ad0b9dc8
title: Create a Semantic Model from a Tableau Published Data Source (PDS)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_data_models_create_from_pds.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3e558fb43ecf94c0454a2334e8918e3e7b492e375058e908100b07a4da603c8
description: Connect Tableau Published Data Sources (PDS) directly to the Semantic Layer to explore Tableau Next using your existing Tableau content, without any data or metadata migration.
products:
  - Data 360
release: "264"
---
# Create a Semantic Model from a Tableau Published Data Source (PDS)

Connect Tableau Published Data Sources (PDS) directly to the Semantic Layer to explore Tableau Next using your existing Tableau content, without any data or metadata migration.

This integration allows you to create a semantic model in Data 360 by connecting it directly to a Published Data Source (PDS) in Tableau Cloud. The PDS serves as the external data definition and query source for the semantic model.

This feature is available for Tableau Next customers only.

- **[Set Up Trust Between Salesforce and Tableau Cloud](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&release=264.0.0&type=5)**  
    To create a semantic model from a PDS, you’ll first need to establish a trusted connection between your Salesforce org and Tableau Cloud site.
- **[Connect a Published Data Source (PDS) to a New Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_create_sm.htm&release=264.0.0&type=5)**  
    Once a trusted connection between your Salesforce org and Tableau Cloud site is configured, you can create a model in the Data 360 Semantic Layer by connecting to the appropriate PDS.
- **[Refresh a Semantic Model Created from a Published Data Source (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_refresh_sm.htm&release=264.0.0&type=5)**  
    Refresh a semantic model created from a Published Data Source (PDS) to synchronize it with updates made to the underlying PDS.
- **[Limitations for Semantic Models Created from a PDS in Tableau Cloud](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_limitations.htm&release=264.0.0&type=5)**  
    Semantic models created from Published Data Source (PDS) in Tableau Cloud currently have the following limitations.
- **[Published Data Source (PDS) Authentication Troubleshooting Guide](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_pds_trblshoot.htm&release=264.0.0&type=5)**  
    Understand and resolve common authentication errors when setting up your Published Data Source (PDS) integration.