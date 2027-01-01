---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e45a2110c81b6f7c6b750c692bde6996e23105d04d623499aa5f4c4cacec758
title: Uploading Files to Amazon S3 from Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_upload_files_to_amazon_s3_from_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_upload_files_to_amazon_s3_from_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfc8a52db7e5d3eb9338c5f0b667863f35d7586551745ed7f4eb7f30b7ad5ce1
description: Upload files directly to your Amazon S3 bucket from Salesforce.
products:
  - Public Sector
release: "264"
---
# Uploading Files to Amazon S3 from Salesforce

Upload files directly to your Amazon S3 bucket from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Considerations for Uploading Files

- You can upload up to 10 files at a time, with a maximum size of 10 GB per file. This is a soft limit.
- You can’t upload or preview files on a mobile device.
- By default, you can only initiate file upload from these locations:
    - Add Files button
    - Attachment icon in a Chatter Feed or Comment
    - Upload Files button on Files Home, Files in Related List, Notes & Attachments in Related List, and the Document Checklist Item Details page and Related List.
    - Custom Omni Input element - External Upload.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note Add the custom Omni input element, External Upload, to an Omniscript so that users can upload files to Amazon S3 buckets.
- To upload files from any other feature or location, you can develop your own custom component by using the File Upload APIs.
- File upload from the [Lightning File Upload component](https://developer.salesforce.com/docs/component-library/bundle/lightning-file-upload/documentation) is not supported.
- File upload from the Asset Library is not supported.

## Example: Upload a File from Files Related List on a Case

To upload a file to Amazon S3 from Related list on a case record:

1. From the App Launcher, find and select **Cases**.
2. Select a case and click **Related**.
3. Under Files, click **Add Files**.
4. In the Select Files window, click **Upload Files**.
5. Select the file to be uploaded.
6. Click **Add**.

The file is uploaded to the configured Amazon S3 bucket. If the admin has retained the standard configuration, then the files are stored under:

Upload path for files related to a record: \_\_sfdcroot\_\_/{ObjectName}/{RecordId}/

Upload path for other files: \_\_sfdcroot\_\_/users/{UserId}/

#### See Also

- [Files Home](https://help.salesforce.com/s/articleView?id=experience.collab_files_using.htm&language=en_US)