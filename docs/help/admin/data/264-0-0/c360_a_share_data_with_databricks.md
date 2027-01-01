---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9e67212aba3e2cadff5c2d0c0c20fcba954b99f7192fdd54dc6e2d8e963e93e
title: Share Data with Databricks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_share_data_with_databricks.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_share_data_with_databricks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d254de67582592705988caf732dc0460a81beb9c51a2f5d717c74701f68e94ee
description: Share Data 360 objects with a Databricks account using a data share. Link the data share to a Databricks data share target to make the Data 360 objects available to the Databricks account.
products:
  - Data 360
release: "264"
---
# Share Data with Databricks

Share Data 360 objects with a Databricks account using a data share. Link the data share to a Databricks data share target to make the Data 360 objects available to the Databricks account.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important

- Data shares don't honor the data governance policies enforced by Data 360. Apply those policies at the data share target.
- To comply with data policies and regulations, data sharing allows you to include the `IndividualGDPRState__dll` object, which provides individuals with consent information. You can create a join between Individual ID and other tables to honor the consent data for an individual at the data share target.
- Admins or privileged users in the receiving organization other than Salesforce Data 360 can view and query all records of the data lake objects (DLOs) mapped to data model objects (DMOs) in the data share. This depends on the security construct defined at the external system.

Before you begin, review [Supported Regions for Databricks Integration](https://help.salesforce.com/s/articleView?id=data.c360_a_data_shares_databricks_supportability.htm&release=264.0.0&type=5 "Data Cloud supports integration with the Databricks regions listed in Databricks clouds and regions.").

1. Identify the Data 360 objects you want to share and create a data share in Data 360. For more information, see [Create a Data Share](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_shares.htm&type=5&language=en_US).
2. To establish connectivity with a Databricks account, create a data share target in Data 360. For more information, see [Create Data Share Target to Connect with Databricks](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_databricks.htm&type=5&language=en_US)
3. To make the Data 360 objects accessible in Databricks, link the data share with the data share target. For more information, see [Link or Unlink Data Shares and Data Share Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_link_data_shares_with_data_share_target.htm&type=5&language=en_US).
    
    You can view shared objects on the Databricks Catalog page.

- **[Create a Data Share Target to Connect with Databricks](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_databricks.htm&release=264.0.0&type=5)**  
    To establish connectivity with a Databricks account, create a data share target in Data 360.
- **[Supported Regions for Databricks Integration](https://help.salesforce.com/s/articleView?id=data.c360_a_data_shares_databricks_supportability.htm&release=264.0.0&type=5)**  
    Data Cloud supports integration with the Databricks regions listed in Databricks clouds and regions.