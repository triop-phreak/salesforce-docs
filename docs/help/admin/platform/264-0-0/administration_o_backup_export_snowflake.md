---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2da2765f098406468d52169f42409337e13d5217d5d253883e22fe406ff7a466
title: Export a Backup to a Snowflake Data Warehouse
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/administration_o_backup_export_snowflake.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_snowflake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d408f4cb65978caa4f1b3a916e2a9014d777b023a267b879d995ec2b452500a
description: You can export a full backup or a backup of selected objects to a Snowflake Data Warehouse.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Export a Backup to a Snowflake Data Warehouse

You can export a full backup or a backup of selected objects to a Snowflake Data Warehouse.

Before uploading data to Snowflake, a Data Warehouse must be created to store the data. For information on creating the Snowflake Data Warehouse, see the [Create Warehouse](https://docs.snowflake.com/en/user-guide/warehouses.html) Snowflake support article.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Own is not responsible for data exported to an external storage and cannot be held responsible for the security, privacy, or protection of data in any external storage. Users are responsible for their security and privacy outside of the Own Data Platform.

1. Navigate to the service to be exported.
2. Click Export. The Export Backup window appears.
3. In the "Export to" drop-down list, select Snowflake.
4. Select the endpoint.
5. Select whether to export All or Specific objects.
6. If you selected Specific, select which objects to export.
7. Click Export.
8. A warning message is displayed if the Data Warehouse is not secure. If this occurs, review the data warehouse configuration to better protect the data being exported.To proceed with the export, click "Yes, export".
    
    The export process starts and the Jobs tab is displayed.
9. Once the export job is complete, check the data warehouse for the exported data.