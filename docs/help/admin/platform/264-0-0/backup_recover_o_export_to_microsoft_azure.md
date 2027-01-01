---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efab3c80d6f3c9bc1836debd38f937adcb9a38ab84f78bea8e6808d52dbbc79f
title: Export a Backup to a Microsoft Azure Blob
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_export_to_microsoft_azure.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_export_to_microsoft_azure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de2d5c150a166e9d5f58a16c9b19b6d482f8b22cf0764db3e9328b0818eef91e
description: Export your Salesforce backup data to a Microsoft Azure blob, so that you can store data externally for additional backups or integrate with other services. Exporting to Azure blob storage can facilitate the use of archived data in external reports, which can help with data analysis and reporting storage.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Export a Backup to a Microsoft Azure Blob

Export your Salesforce backup data to a Microsoft Azure blob, so that you can store data externally for additional backups or integrate with other services. Exporting to Azure blob storage can facilitate the use of archived data in external reports, which can help with data analysis and reporting storage.

Before users can upload data to Microsoft, an Azure blob container must be created to store the data. Perform the following:

- Create a blob container for storing the data. For more information, please review the following [Microsoft support article](https://docs.microsoft.com/en-us/azure/storage/blobs/storage-quickstart-blobs-portal).
- Create a new Azure endpoint in Backup & Recover.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Own is not responsible for data exported to an external storage and cannot be held responsible for the security, privacy, or protection of data in any external storage. Users are responsible for their security and privacy outside of the Own Data Platform.

1. Navigate to the service to be exported.
2. Click Export.
    
    The Export Backup window appears.
3. On the Export to drop-down list, select Microsoft Azure Blob.
4. Select the endpoint.
5. Select whether to export All or Specific objectstables.
    
    If Specific objectstables was selected, select which objectstables to export.
6. Click Export.
    
    A warning message is displayed if the Azure Blob Container is not secure. If this occurs, please review the container configuration to better protect the data being exported. To proceed with the export, click Yes, export.
7. The export process starts and the Jobs tab is displayed.
8. Once the export job is complete, check the Azure blob container for the exported data.

The process for exporting a full backup from Backup & Recover to an Azure Blob Container is the same for Salesforce, ServiceNow, and Microsoft Dynamics. In this example, exporting from Backup & Recover for Salesforce is shown.