---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 554dfd8220ecc294ef5992b47c8de073eaa44f8165ed0b883d9b6253f93b11e9
title: Dynamics Scheduled Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_scheduled_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_scheduled_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ef2cde85012e6010164a0a5251b02764d02db815928bbfb90691935d40d25cf
description: Automate the export of data from a service to a specified endpoint such as an S3 Bucket, SQL Azure Blob, or Snowflake. Dynamics Scheduled Export facilitates regular data backups or data sharing by automating the export process, which saves time and reduces manual effort.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Dynamics Scheduled Export

Automate the export of data from a service to a specified endpoint such as an S3 Bucket, SQL Azure Blob, or Snowflake. Dynamics Scheduled Export facilitates regular data backups or data sharing by automating the export process, which saves time and reduces manual effort.

Users are limited to two scheduled exports per service. When that limit is reached, the "New Scheduled Export..." button is disabled (grayed out).

## Create a Scheduled Export

1. Select the service to use.
2. Click "New Scheduled Export...".
    
    The New Scheduled Export window opens.
3. Enter a name for the new export.
4. In the Export to drop-down list, select S3 Bucket, SQL, Azure Blob or Snowflake.
5. Select an endpoint.
    
    A success message appears.
6. Select the Frequency from the following options:
    
    - Weekly: Select the day of the week, how often per weeks, and the hour.
    - Daily: Select the hour.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
        
        Note The time zone is set according to user profile settings.
7. Select whether to export All or Specific tables.
8. If Specific tables was selected, filter or scroll to select the desired tables.
9. If applicable, select whether to include attachments.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note The option to include attachments is only visible when S3 Bucket, Azure Blob or Snowflake was selected for "Export to".
10. Click Save.

The table contains the following information:

- Name
- Endpoint
- The status of the last scheduled export:
    - Completed Successfully: The export of your backup to your endpoint was successful.
    - Failed: The export failed due to an error.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
        
        Note If your export fails, check the endpoint validity or job status for more information.
- You can select to edit or delete a scheduled export.

## Edit a Scheduled Export

1. To edit a scheduled export, click the three-dot menu icon.
    
    The Edit option is displayed.
2. Click Edit.
    
    The "Edit Scheduled Export" modal is displayed.
3. Make any required changes to the scheduled export.
4. Click Save to confirm the changes.

## Delete a Scheduled Export

1. To delete a scheduled export, click the three-dot menu icon.
    
    The Delete option is displayed.
2. Click Delete.
    
    The delete modal is displayed.
3. Click "Yes, delete it".