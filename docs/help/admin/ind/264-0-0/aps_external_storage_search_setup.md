---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bacd25f11bc5028da99769226e31c8a78eb442e94afc12411a4e341d118d5f3
title: Set Up Semantic Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_external_storage_search_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5905c61cd453f10bb6a2c4c3db70a48fd220a9bfdbd9a432ad485de0ff45b6e5
description: Configure AWS services, connect them to your Salesforce org, and add semantic search to record pages and Agentforce agents.
products:
  - Public Sector
release: "264"
---
# Set Up Semantic Search

Configure AWS services, connect them to your Salesforce org, and add semantic search to record pages and Agentforce agents.

- **Prerequisite: Prepare Your AWS Environment** — Set up the AWS account, region, source bucket, and metadata convention that search requires.
- **Step 1: Enable External Storage Search** — Turn on the feature and grant access in your Salesforce org.
- **Step 2: Set Up a Search Index** — Configure Amazon Bedrock or Amazon Kendra to index your S3 files.
- **Step 3: Set Up the Search API Gateway** — Expose the search service through an API your org can call.
- **Step 4: Connect the Search Service to Your Org** — Add a named credential and configuration so your org can run searches.
- **Step 5: Add Semantic Content Search to a Record Page** — Place the search component where users need it.
- **Step 6: Set Up External Storage Skills with Agentforce** — Configure an Agentforce agent to help users search through a chat interface.

- **[External Storage Search Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_prereq.htm&release=264.0.0&type=5)**  
    Before you configure semantic search, complete the prerequisites.
- **[Prepare Existing Files for Ingestion](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_prepare_files.htm&release=264.0.0&type=5)**  
    Create metadata sidecar files so that the search service can associate existing Amazon S3 objects with Salesforce files.
- **[Set Up a Search Index for Amazon S3 Files](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_index.htm&release=264.0.0&type=5)**  
    Choose Amazon Bedrock or Amazon Kendra to index files in the Amazon S3 bucket connected to your Salesforce org.
- **[Configure a Gateway API for External Storage Search](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_gateway.htm&release=264.0.0&type=5)**  
    Expose Amazon Bedrock or Amazon Kendra through an AWS API that accepts Salesforce search requests and returns supported search results.
- **[Connect the External Search Service to Your Salesforce Org](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_connect.htm&release=264.0.0&type=5)**  
    Create authenticated callout configuration and identify the active AWS search provider for your Salesforce org.
- **[Add External Storage Search to a Record Page](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_add_component.htm&release=264.0.0&type=5)**  
    Add the Amazon S3 Search Results component to a Lightning record page so that users can search files associated with the current record.
- **[External Storage Semantic Search Agent Actions](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_agent_topic_and_actions.htm&release=264.0.0&type=5)**  
    The External Storage Semantic Search subagent helps users find files stored in external storage systems by searching images, audio recordings, video footage, and PDF documents.

#### See Also

- [External Storage of Files with Amazon S3 for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_external_file_storage_amazons3.htm&release=264.0.0&type=5 "Connect your Amazon Simple Storage Service (S3) to your Salesforce org to work with large, high-volume files directly from within Salesforce. Public sector organizations can access, search, stream, attach, and upload files without leaving the Salesforce platform.")