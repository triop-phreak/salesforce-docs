---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 180bb77d2dd2c708aa253e893da0cebb859f43291d820b1b973d1d7733994a93
title: Export a Backup to an Amazon S3 Bucket
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/administration_o_backup_export_amazon.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_amazon.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c087e7ff0eaff1342e35625d4a10aa127dc3f6171053a382f2bc10c6ebcbc5ac
description: You can export backup data to an external Amazon S3 bucket. You can export a full backup or a backup of selected objects.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Export a Backup to an Amazon S3 Bucket

You can export backup data to an external Amazon S3 bucket. You can export a full backup or a backup of selected objects.

Before users can upload data to Amazon, an S3 Bucket and IAM Access Key must be created in one of the AWS Regions to store the data. You also need to create an Amazon endpoint in Backup and Recover.

FedRAMP customers must create the bucket in the GovCloud (US) region.

For information on how to create an S3 Bucket see [Creating a general purpose bucket](https://docs.aws.amazon.com/AmazonS3/latest/userguide/creating-bucket.html) Amazon support article.

For information on how to generate an IAM Access Key with write access see [Identity and Access Management for Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/IAM.html) Amazon support article.

For information on how to create an Amazon endpoint in Backup and Recover see [Create and Manage Endpoints for Backup Export](https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_endpoints.htm&release=264.0.0&type=5 "In the Endpoints tab of the Account Settings page, you can view existing endpoints, as well as create a new endpoint to export your backup.")

Own is not responsible for data exported to an external storage and can't be held responsible for the security, privacy, or protection of data in any external storage. Users are responsible for their security and privacy outside of the Own Data Platform.

1. Navigate to the service to be exported.
2. Click Export. The Export Backup window appears.
3. On the "Export to" drop-down list, select Amazon S3 or S3 GovCloud (US).
4. Select the endpoint.
5. Select whether to export All or Specific objects.
    1. If Specific objects is selected, select which objects to export.
6. Click Export.
7. A warning message is displayed if the S3 Bucket is not secure. If this occurs, review the bucket configuration to better protect the data being exported. To proceed with the export, click "Yes, export".
8. The export process starts and the Jobs tab is displayed.
9. Once the export job is complete, check the S3 Bucket for the exported data.

The export process creates a folder with the backup name under the provided path. The .gzip file created for each object is a zipped .csv file. The export uploads the files to this folder. If a file was previously uploaded, containing the same backup and object data, that file is overwritten. To keep all historic versions of the object, enable versioning on the S3 Bucket.