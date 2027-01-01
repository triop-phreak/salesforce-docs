---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50b1b60b9ec85183b4cd7c6a8582a0fe036255a82709ffff5b8b57fb25b8e7b3
title: Update Existing Data Lake Objects Directly in Your Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_data_edit_dlo.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_edit_dlo.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c874321acab47b8c3d0c1df46edc45f53354db4fcd3aaaaa6945ca0b1ced99a
description: You can now manage data visibility and system speed in your workspace. This update supports actions such as reassigning data sources to different data spaces and renaming fields that align with business terminology. Also, you can improve data performance by setting custom refresh intervals and acceleration for faster data retrieval.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Update Existing Data Lake Objects Directly in Your Workspace

You can now manage data visibility and system speed in your workspace. This update supports actions such as reassigning data sources to different data spaces and renaming fields that align with business terminology. Also, you can improve data performance by setting custom refresh intervals and acceleration for faster data retrieval.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** To rename fields, from your workspace open or add an external data source. Click **Customize Data Lake Object** and locate the column you want to rename. Type in a new name and save it.

![Selecting Customize Data Lake Object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_data_edit_dlo.png)

To reassign a Data Lake Object to a different data space, click **Create Data Lake Object**. Click **Edit** in the Data spaces assigned section and select the data space you want. To begin a full or incremental refresh, click **Edit** in the Accelerate Data section.

![Selecting a new data space.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_data_edit_dlo_2.png)

#### See Also

- [_Salesforce Help_: Adding Assets to a Data Space](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add_assets_to_data_space.htm&language=en_US)
- [_Salesforce Help_: Enabling Acceleration for Data Connections](https://help.salesforce.com/s/articleView?id=analytics.tua_data_enable_acceleration.htm&language=en_US)
- [_Salesforce Help_: Caching or Acceleration in Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_accelerated_data_lake_objects.htm&language=en_US)
- [_Salesforce Help_: Zero Copy Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&language=en_US)