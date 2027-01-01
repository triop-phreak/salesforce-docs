---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edd299f4f37ebda9198ff78cd3cdb511d262a50761e85da0bd85631ab104ed53
title: Export to Azure Blob Storage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_export_to_azure_blob_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_export_to_azure_blob_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b489c0301ab4bcc96c755de6171f2f53c9d2bdf339a15317146c309ee7cb5a0
description: Export archived data in the Archive managed package to Azure Blob Storage and include it in your external reports. Azure Blob Storage, part of Microsoft's cloud platform, is designed to handle large volumes of unstructured data, such as text files and binary data. This export capability supports Azure Data Lake Storage Gen2 for enterprise-level big data analytics.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Export to Azure Blob Storage

Export archived data in the Archive managed package to Azure Blob Storage and include it in your external reports. Azure Blob Storage, part of Microsoft's cloud platform, is designed to handle large volumes of unstructured data, such as text files and binary data. This export capability supports Azure Data Lake Storage Gen2 for enterprise-level big data analytics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

Set up an Azure Blob Storage container in your Azure environment. The Azure Blob Storage account must match the type of storage linked to your Archive account, such as Azure Blob for Azure environments. Export to Azure supports all attachments.

Important Considerations

- A one-time full export using the Export All Objects option is recommended for up to 100,000 records. For datasets exceeding this amount, we advise using [incremental exports](https://help.salesforce.com/s/articleView?id=platform.archive_o_archive_incremental_export.htm&release=264.0.0&type=5 "Rather than exporting the entire dataset from the Archive managed package every time, export only the data that was changed or added since the last export."). Incremental exports can be configured using the Schedule Automatic Exports feature after an initial export.
- We do not assume responsibility for data security, privacy, or protection once the data is exported from Archive to external storage. You are solely responsible for managing your Azure Blob's security, such as policies, permissions, and so on.
- You can only export to storage that matches your account with Own Archive. For example, if you're running on Azure, you can export to an Azure Blob Storage. Exporting to Azure Blob Storage includes all attachments.

To export data to Azure Blob Storage:

1. Access the Export
    
    In the Archive app in your Salesforce environment, navigate to the top-right corner of the Home page and click the Export button.
2. Select Azure Blob Storage
    
    In the Export Data window, from the Export to dropdown, select Azure Blob Storage.
3. Enter Azure Blob Storage Details
    
    Complete these fields.
    
    - Azure Blob Storage Account Name
    - Container Name
    - Path
        
        Example path: `mycontainer/myblob`
    - Secret Key
        
        Enter the secret key associated with your Azure Blob account.
        
        Example secret key: `cMnGBfdln5fgkKsZLkmfzBSTq3RyWRXXGFvFUGjsk2ZwfNei4Fh3XoIIGMfZ75itJ+LXMT e9nnl8do+BZ/KJaA==`
4. Choose Export Settings
    
    - Export All Objects: This option exports all available objects to the Azure Blob.
    - Export Selected Objects Only: Select specific objects to export. The initial export includes all selected objects; subsequent exports only contain incremental data.
5. Schedule Automatic Exports (Recommended)
    
    If you want to export new data on a regular basis (incremental export), check the Automatically export new data checkbox. This is particularly recommended for datasets larger than 100,000 records after an initial export.
6. Save & Export
    
    After configuring the export, click **Save & Export**. The system generates a snapshot of the archived data at the time of export. Data archived after the process begins isn't included.