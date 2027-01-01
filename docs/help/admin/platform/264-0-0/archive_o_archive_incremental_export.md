---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db9c1ed77c5a7fa79ffe1ecf8f19f97cb44201ff29e38530442679ac58a5116d
title: Archive Incremental Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_archive_incremental_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_archive_incremental_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3805b1276a8970aae880b3fcc8f73b491dce95c09272a5dc520fb423bbce9a64
description: Rather than exporting the entire dataset from the Archive managed package every time, export only the data that was changed or added since the last export.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Archive Incremental Export

Rather than exporting the entire dataset from the Archive managed package every time, export only the data that was changed or added since the last export.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

In Archive the incremental export runs each day and exports as much as possible in a 23-hour period. The next day, a new incremental export begins, starting after the last recorded exported record of the previous day. The incremental export can take some time to catch up on all the data in Archive, depending on how much data has accumulated before the incremental export was initiated.

After it catches up, only newly archived data is exported. There can be days when the incremental export doesn't run.

When you export to your Amazon S3 bucket or Azure Blob Container, you can select specific objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note You can only export to storage that matches your account platform, such as S3 Bucket for AWS or Azure Blob for Azure.

The next daily export reviews all records in the archive, exporting only the records that match the selection criteria. This export is done in daily runs up to 23 hours, until all the data in the archive is covered, and any new data is exported as it’s detected.

For more information, see [Export to Amazon S3 Bucket](https://help.salesforce.com/s/articleView?id=platform.archive_o_export_to_s3_bucket.htm&release=264.0.0&type=5 "Export data from the Archive managed package to an Amazon S3 bucket. A S3 bucket covers prerequisites, important considerations, and detailed steps for setting up the export process. These steps include entering AWS credentials, choosing export settings, scheduling automatic exports, and verifying the export.") and [Export to Azure Blob](https://help.salesforce.com/s/articleView?id=platform.archive_o_export_to_azure_blob_storage.htm&release=264.0.0&type=5 "Export archived data in the Archive managed package to Azure Blob Storage and include it in your external reports. Azure Blob Storage, part of Microsoft's cloud platform, is designed to handle large volumes of unstructured data, such as text files and binary data. This export capability supports Azure Data Lake Storage Gen2 for enterprise-level big data analytics.").