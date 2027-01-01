---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a73cd0bf0b71311fc7ac8ce6e35b4c3a572b5edf536bc6c68ea46c23fdca973d
title: External Storage of Files with Amazon S3 for Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_external_file_storage_amazons3.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_external_file_storage_amazons3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c816d3b6df0afff30facdacec58690425c3ff62f0e04713e5c15126a65ae40b
description: Connect your Amazon Simple Storage Service (S3) to your Salesforce org to work with large, high-volume files directly from within Salesforce. Public sector organizations can access, search, stream, attach, and upload files without leaving the Salesforce platform.
products:
  - Public Sector
release: "264"
---
# External Storage of Files with Amazon S3 for Public Sector

Connect your Amazon Simple Storage Service (S3) to your Salesforce org to work with large, high-volume files directly from within Salesforce. Public sector organizations can access, search, stream, attach, and upload files without leaving the Salesforce platform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Public sector organizations often need to manage and store large files—over petabytes—to meet compliance requirements. For example, caseworkers and other stakeholders working on investigative cases must store digital evidence that includes a high volume of video or media files and documents. This evidence can come from various sources, such as body camera footage, investigative recordings, and IoT devices.

By integrating Amazon S3 with Salesforce, you can enable caseworkers, investigators, and other business users to:

- Link files in Amazon S3 to a Salesforce record. For example, investigators and forensic analysts can efficiently locate relevant digital evidence within large volumes of data stored in Amazon S3, and then link it to a case record.
- Upload files to S3 from within Salesforce. For example, investigators can directly upload large video evidence file to a case record in Salesforce that’s configured to store the files in Amazon S3.
- Search the content inside files linked to a record using natural language. For example, an investigator on a case can search "license plate ABC" and get back the exact 30-second clip in a body-camera video where it's mentioned, or the page of a report where it appears, without opening each file.

Beyond linking, uploading, and streaming files, you can enable semantic search over your connected Amazon S3 storage. Semantic search indexes the content of your files, full text in documents, transcribed speech in audio and video, and text extracted from images, so users find the right evidence by meaning, not just by file name. Searches run from a Salesforce record and return only the files the user already has permission to see.

Users can preview and stream the linked and uploaded files in the browser without needing to download them first.

To learn about accessing external data from external systems other than Amazon S3, such as Quip, Google Drive, SharePoint, or Box, see [Salesforce Files Connect](https://help.salesforce.com/s/articleView?id=experience.collab_admin_files_connect.htm&language=en_US).

- **[Search Amazon S3 Files by Meaning](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_overview.htm&release=264.0.0&type=5)**  
    Find information inside documents, audio, video, and images stored in Amazon S3 by using natural-language queries.
- **[Amazon S3 Integration Setup Workflow](https://help.salesforce.com/s/articleView?id=ind.psc_amazons3_integration_setup_workflow.htm&release=264.0.0&type=5)**  
    Explore the steps to integrate Amazon S3 with Salesforce to access and upload files. The setup is divided into two key steps: File Access and File Upload. You can assign permissions to control which users can only access files and which users have permission to both access and upload them.
- **[Set Up Amazon S3](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_amazon_s3.htm&release=264.0.0&type=5)**  
    Before you set up Salesforce connection to Amazon S3, make sure that you complete the required setup on Amazon S3.
- **[Set Up File Access in Amazon S3](https://help.salesforce.com/s/articleView?id=ind.psc_external_storage_access_setup.htm&release=264.0.0&type=5)**  
    Set up Amazon S3 and use Files Connect to set up Amazon S3 as an external storage system in Salesforce.
- **[Set Up File Upload to Amazon S3](https://help.salesforce.com/s/articleView?id=ind.psc_external_storage_upload_setup.htm&release=264.0.0&type=5)**  
    Let your users upload files to an Amazon S3 bucket from within Salesforce. For a standard configuration, specify the external data source. By default, files are uploaded to predefined file paths in the external data source.
- **[Set Up Semantic Search](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_setup.htm&release=264.0.0&type=5)**  
    Configure AWS services, connect them to your Salesforce org, and add semantic search to record pages and Agentforce agents.
- **[Accessing Amazon S3 Content from Salesforce](https://help.salesforce.com/s/articleView?id=ind.psc_access_amazon_s3_content_from_salesforce.htm&release=264.0.0&type=5)**  
    Link, access, search for, and stream files stored in Amazon S3 directly from Salesforce.
- **[Uploading Files to Amazon S3 from Salesforce](https://help.salesforce.com/s/articleView?id=ind.psc_upload_files_to_amazon_s3_from_salesforce.htm&release=264.0.0&type=5)**  
    Upload files directly to your Amazon S3 bucket from Salesforce.
- **[Search File Content on a Record Page](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_use.htm&release=264.0.0&type=5)**  
    Describe the information that you need and review relevant content in Amazon S3 files associated with a Salesforce record.

#### See Also

- [External Documentation: Getting started with Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/GetStartedWithS3.html)