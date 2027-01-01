---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a745a7be01f9cd5acc300f62188535366f5901dc53aa0c9be8479894f527381
title: Manually Configure Contract Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_search_datakit_manual_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_search_datakit_manual_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8e37c238c3ce508b47d98a5a6f7315503dc2d8620bfdbf5064cae8b5be6baac
description: Set up Contract Search manually to get fast, reliable answers across thousands of contracts. Use natural language to ask questions and receive relevant results along with AI-generated summaries.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Manually Configure Contract Search

Set up Contract Search manually to get fast, reliable answers across thousands of contracts. Use natural language to ask questions and receive relevant results along with AI-generated summaries.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important Starting Winter ’26, Salesforce recommends setting up Contract Search by deploying the Contract Document data kit. See [Set Up Contract Search By Using Prebuilt Data Kit](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_search_datakit_overview.htm&release=264.0.0&type=5 "Use a home or companion org architecture for centralized search, and deploy all required components in a single click with the prebuilt Contract Document data kit."). Manual setup steps apply only to customers who configured Contract Search in Summer ’25.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

## Sequence to Complete Contract Search Setup Manually

To set up Contract Search, perform these tasks:

- [Prepare Your Org for Contract Search](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_prepare_your_org_for_contract_search.htm&type=5&language=en_US)
- [Grant Dataspace, File, and Contract Object Access](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_grant_dataspace_file_and_contract_object_access.htm&type=5&language=en_US)
- [Set Up Salesforce Contract Document Indexing in Data Cloud for Manual Contract Search Set Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_salesforce_contract_document_indexing_in_data_cloud.htm&type=5&language=en_US)
- [Create a Vector Search Index for Contract Documents for Manual Contract Search Set Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_vector_search_index_for_contract_documents.htm&type=5&language=en_US)
- [Configure an Integration User for Manual Contract Search Set Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_an_integration_user_for_contract_search.htm&type=5&language=en_US)
- [Set Up Data Governance for Contract Search](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_data_governance_for_contract_search.htm&type=5&language=en_US)

- **[Set Up Salesforce Contract Document Indexing in Data Cloud for Manual Contract Search Set Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_salesforce_contract_document_indexing_in_data_cloud.htm&release=264.0.0&type=5)**  
    Configure Salesforce CRM connector to stream contract documents and metadata into Data Cloud. This configuration enables AI-powered semantic search through vector embeddings that interpret natural language queries and return relevant results.
- **[Create a Vector Search Index for Contract Documents for Manual Contract Search Set Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_vector_search_index_for_contract_documents.htm&release=264.0.0&type=5)**  
    Use the Search Index Builder to create a vector search index on Contract Document Version. This index powers AI-driven contract search using semantic matching and document filtering.
- **[Configure an Integration User for Manual Contract Search Set Up](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_an_integration_user_for_contract_search.htm&release=264.0.0&type=5)**  
    Create and configure an integration user to control access to contract data in Data Cloud. This user is required to support secure contract search operations.