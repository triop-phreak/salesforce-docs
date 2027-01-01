---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40faf1866e2562e01bdc5a71e2bc0e879d0ac8fd895a06c58b27a9f36daafb77
title: Set Up a Search Index for Amazon S3 Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_external_storage_search_index.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_index.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec98d269749d2aff89a5b86b0d8a4217b346bf43b34125e65cbb093541100f82
description: Choose Amazon Bedrock or Amazon Kendra to index files in the Amazon S3 bucket connected to your Salesforce org.
products:
  - Public Sector
release: "264"
---
# Set Up a Search Index for Amazon S3 Files

Choose Amazon Bedrock or Amazon Kendra to index files in the Amazon S3 bucket connected to your Salesforce org.

A search index makes your Amazon S3 file content searchable by meaning. Configure one supported search service for each active External Storage Search configuration.

- **Amazon Bedrock:** Use an Amazon Bedrock knowledge base with the connected S3 bucket as its data source.
- **Amazon Kendra:** Use an Amazon Kendra index with the connected S3 bucket as its data source.

- **[Set Up Amazon Bedrock for External Storage Search](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_bedrock.htm&release=264.0.0&type=5)**  
    Build an Amazon Bedrock knowledge base and connect it to the Amazon S3 bucket used by your Salesforce org.
- **[Set Up Amazon Kendra for External Storage Search](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_kendra.htm&release=264.0.0&type=5)**  
    Configure an Amazon Kendra index to ingest and search files in the Amazon S3 bucket connected to your Salesforce org.