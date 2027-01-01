---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca855f356148d58d22514dd6c244f191d5230bf6b0ac1c33f16959ba47ce8c10
title: Prerequisites for B2C Commerce with Agentforce Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_marketing_setup_prereq.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_marketing_setup_prereq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58a83d8821dfbe0f11a4574defd2de37567768c803ac935d5da9fb258498dcf6
description: Before you can use B2C Commerce with Agentforce Marketing, configure the required Salesforce apps and features.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Prerequisites for B2C Commerce with Agentforce Marketing

Before you can use B2C Commerce with Agentforce Marketing, configure the required Salesforce apps and features.

- [Data 360 for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_overview.htm&language=en_US)
    
    For non-production setup, see [Using Non-Production B2C Commerce Environments with Data 360](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_non_production_environments.htm&language=en_US).
- Ingest your B2C Commerce domain, analytical, and engagement event data into Data 360. See [Ingesting B2C Commerce Data into Data 360](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_data_ingestion_container.htm&language=en_US).
- [Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_main.htm&language=en_US)
- [Install and Deploy Data Streams for Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_install_main.htm&language=en_US)

## Connect B2C Commerce to Salesforce

Use the Salesforce Connection page to enable data exchange between your B2C Commerce instance and a dedicated Salesforce org.

See [Connect Your B2C Commerce Instance to Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&language=en_US).

## Map B2C Commerce Sites to Data 360 Data Spaces

A data space partitions your data for profile unification, insights, and marketing in Data 360. In Data 360, create a separate data space for each B2C Commerce site. Then in B2C Commerce, map each site to its corresponding Data 360 data space.

In Data 360, create your data spaces. See [About Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&language=en_US).

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Site Preferences** | **Salesforce Data Cloud** | **Feature Configurations** | **Data Space Mapping**.
2. In the dropdown, select the data space that corresponds to the currently selected site.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)
    
    Warning You can’t change data space mappings after they’ve been saved.
3. Click **Save**.

Complete this process for any other sites that will use B2C Commerce with Agentforce Marketing features.