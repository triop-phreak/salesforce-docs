---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df05784a7bec6fb335b1468dd4ed5d3a04ceffc4426dd2da7dc93b3683428b56
title: Upload Files to Amazon S3
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/uploadfilestoamazons3/psc-custom-lwc-upload-files-to-amazon-s3.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psc-custom-lwc-upload-files-to-amazon-s3.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63eb47255e85194ead2d70eddf7acdd6c225a524afdf2da80551059afe2f70ba
products:
  - Public Sector
---

# Upload Files to Amazon S3

This section explains how to create a custom Lightning Web Component (LWC) that uploads the files directly from Salesforce to an Amazon S3 bucket.

## Prerequisites

Set up an external data source for Amazon S3 bucket in Salesforce org. See[S3 External Data Source Setup Guide](https://help.salesforce.com/s/articleView?id=ind.psc_external_file_storage_amazons3.htm&type=5).

## Overview

The Bring Your Own Blob (BYOB) architecture offloads the storage and processing of files from Salesforce servers to Amazon S3 servers. By using a client-side LWC approach, files are uploaded directly from the browser to Amazon S3.

## How It Works

The upload process includes three primary stages:

-   Initialize Upload: Retrieve Amazon S3 upload parameters and signed URLs from Salesforce.
-   File Upload Process: Transfer the file content directly from the browser to Amazon S3.
-   Complete Upload: Notify Salesforce to create a ContentDocument record that links to the S3 file.

-   **[Initialize the Upload](https://developer.salesforce.com/docs/industries/public-sector-dev/uploadfilestoamazons3/psc-custom-lwc-initialize-upload.md)**  


    When a user selects a file, the LWC first retrieves the S3 upload parameters using the Salesforce Connect API.

-   **[Upload File Content to Amazon S3](https://developer.salesforce.com/docs/industries/public-sector-dev/uploadfilestoamazons3/psc-custom-lwc-upload-file-content-to-amazon-s3.md)**  


    Use the code snippet below to create an LWC component to upload the file and add it to a Lightning page.

-   **[Complete the Upload](https://developer.salesforce.com/docs/industries/public-sector-dev/uploadfilestoamazons3/psc-custom-lwc-complete-upload.md)**  


    Once all content is transferred to S3, the LWC invokes the complete upload API in Salesforce.

-   **[Error Handling and Best Practices](https://developer.salesforce.com/docs/industries/public-sector-dev/uploadfilestoamazons3/psc-custom-lwc-error-handling.md)**  


    If a user cancels the upload or an error occurs during the process, the LWC should call the abort file upload API to clean up any partially uploaded data in S3.


