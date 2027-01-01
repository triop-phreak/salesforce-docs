---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8482840ff481de1de5ceee2a85ab13aa34debe7c57c8379d07bcbe9df2811bb6
title: Manage Scheduled Exports for a Data Backup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/administration_o_backup_export_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 436b31c1e53b4855a804af4775408aa43676bd56490a00dcce4f464b29ab7224
description: Schedule an export of your backup data to your existing endpoints in the Schedule Exports menu. When the Scheduled Export runs, it will export your last successful backup (either full or for specific objects).
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Scheduled Exports for a Data Backup

Schedule an export of your backup data to your existing endpoints in the Schedule Exports menu. When the Scheduled Export runs, it will export your last successful backup (either full or for specific objects).

You can see the export in the Jobs tab under Scheduled backup export.

Only an Admin or a Master Admin can create, edit, or delete a scheduled export.

The process for creating and managing Scheduled Exports is the same for Salesforce, ServiceNow, and Microsoft Dynamics.

- **[Create and Manage Endpoints for Backup Export](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_endpoints.htm&release=264.0.0&type=5)**  
    In the Endpoints tab of the Account Settings page, you can view existing endpoints, as well as create a new endpoint to export your backup.
- **[Export a Backup to an Amazon S3 Bucket](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_amazon.htm&release=264.0.0&type=5)**  
    You can export backup data to an external Amazon S3 bucket. You can export a full backup or a backup of selected objects.
- **[Export a Backup to an SQL Database](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_sql.htm&release=264.0.0&type=5)**  
    You can export manually backup data to an SQL database using a generated SQL script which inserts all data and relationships into the database. You can export a full backup or a backup of selected objects.
- **[Export a Backup to a Microsoft Azure Blob](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_export_to_microsoft_azure.htm&release=264.0.0&type=5)**  
    Export your Salesforce backup data to a Microsoft Azure blob, so that you can store data externally for additional backups or integrate with other services. Exporting to Azure blob storage can facilitate the use of archived data in external reports, which can help with data analysis and reporting storage.
- **[Export a Backup to a Snowflake Data Warehouse](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_snowflake.htm&release=264.0.0&type=5)**  
    You can export a full backup or a backup of selected objects to a Snowflake Data Warehouse.
- **[Salesforce Objects Excluded from Exports](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_excluded_objects.htm&release=264.0.0&type=5)**  
    Some objects are skipped when exporting to Endpoints in MySQL, Amazon S3, Azure Blob, or Snowflake Data Warehouse.
- **[Considerations for Viewing Large CSV Files](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_view_large_csv_considerations.htm&release=264.0.0&type=5)**  
    When you view and manage large CSV files in Salesforce Backup & Recover, keep these points in mind.

## Create a Scheduled Export

You can create up to two scheduled exports per service. When you reach the limit, the New Scheduled Export button is disabled (appears gray).

1. From the Own Dashboard, select the service for which you want to create a new scheduled export. The Scheduled Exports page appears.
2. Click New Scheduled Export. The New Scheduled Export window appears.
3. In the Name field, enter a scheduling name.
4. In the Export to drop-down list, select either S3 Bucket, SQL, Azure Blob or Snowflake.
5. In the Select Endpoint drop-down list, select the destination endpoint. A Ready message appears.
6. Define the Frequency, from either of the following options:
    
    1. Weekly: Select the day of the week, how often per weeks, and the hour.
    2. Daily: Select the hour.
    
    The time zone is set according to your default profile settings.
7. In Export Objects, choose whether to export All or Specific objects.
    1. If you chose Specific objects, select the objects from the list.
    2. If applicable, select whether to include attachments.
        
        The option to include attachments is only visible when you select to export to your S3 Bucket, Azure Blob or Snowflake.
8. Click Save, to complete defining the new scheduled export instance.

## Edit or Delete an Existing Scheduled Export

1. In the Scheduled Exports page, right-click on the scheduled export that you want to edit.
    
    A popup menu appears, with 2 options (Edit or Delete).
2. If you choose Delete, a confirmation message appears, prompting you to confirm that you want to delete the scheduled export instance.
3. If you choose Edit, the Edit Scheduled Export window appears. It is identical to the Create Scheduled Export window (see above).
4. Follow the instructions in the Create Scheduled Export section, above.
5. Click Save, to complete editing the selected scheduled export instance.