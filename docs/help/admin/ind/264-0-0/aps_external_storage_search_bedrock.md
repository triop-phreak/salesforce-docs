---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a09b90e17703c628c28fd300fe0151ce52001d069a124e34d8a4b0201220106
title: Set Up Amazon Bedrock for External Storage Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_external_storage_search_bedrock.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_bedrock.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2084c9cfa7a399d7ebb4b0d8c33214cf4a7bba1ac9bd7ab05ad9c53b59f67886
description: Build an Amazon Bedrock knowledge base and connect it to the Amazon S3 bucket used by your Salesforce org.
products:
  - Public Sector
release: "264"
---
# Set Up Amazon Bedrock for External Storage Search

Build an Amazon Bedrock knowledge base and connect it to the Amazon S3 bucket used by your Salesforce org.

Before you begin:

- Verify that you have permission to create and manage Amazon Bedrock knowledge bases, data sources, and related resources.
- Make sure that the S3 bucket and knowledge base use the same AWS Region.
- Prepare metadata sidecars for files that existed before External Storage Search was enabled. See [Prepare Existing Files for Amazon Bedrock](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_prepare_files.htm&release=264.0.0&type=5 "Create metadata sidecar files so that the search service can associate existing Amazon S3 objects with Salesforce files.").

## Create an Amazon Bedrock Knowledge Base

1. In Amazon Bedrock, create a knowledge base.
2. Select the same AWS Region as the Amazon S3 bucket connected to your Salesforce org.
3. Complete the knowledge base configuration.
    
    See [Knowledge bases](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html) in the AWS documentation.

## Configure the Amazon S3 Data Source

1. Open the Amazon Bedrock knowledge base.
2. Add an Amazon S3 data source.
3. Select the S3 bucket connected to your Salesforce org.
4. Complete the data source configuration.
    
    See [Connect to Amazon S3 for your knowledge base](https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html) in the AWS documentation.
5. Synchronize the data source.
    
    See [Sync your data source](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html) in the AWS documentation.
6. Verify that the expected files and their Salesforce metadata are available to the knowledge base.