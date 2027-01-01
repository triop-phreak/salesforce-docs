---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c79caa34cc9bd1e47d7c9ec2d7dcc83616bd795af212f500120df2140b57ec77
title: Bulk Extraction with Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_bulk_extra_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32a394e5915aab22d1f7f3cd61025541698e2598b76747a306da07420d79eae7
description: Process documents directly from external repositories without uploading each file individually. Use Data Cloud and Document AI to extract large volumes of contract data and convert unstructured data into structured records. Create templates to define which contract fields and clauses to extract.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Bulk Extraction with Contracts AI

Process documents directly from external repositories without uploading each file individually. Use Data Cloud and Document AI to extract large volumes of contract data and convert unstructured data into structured records. Create templates to define which contract fields and clauses to extract.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

Documents stored in sources such as SharePoint, Amazon S3, or Google Cloud Storage are brought into an Unstructured Data Model Object (UDMO), which acts as the source for extraction. Extraction runs asynchronously. After you create and submit a configuration, Document AI processes documents in batches and writes extracted data to output Data Lake Objects (DLOs).

## Key Capabilities

- Extract fields and clauses from many contracts in bulk.
- Process documents directly from external repositories without uploading each file individually.
- Use extraction templates to define what data to extract, such as contract fields and clauses.
- Automatically generate structured records for downstream contract creation.
- Assign extracted results to business users for review and processing.

1. **[Set Up Bulk Contract Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_prepare.htm&release=264.0.0&type=5)**  
    Bulk contract extraction uses Einstein Generative AI, Document AI, and Data Cloud.
2. **[Connect an External Repository for Bulk Contract Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_external_repo.htm&release=264.0.0&type=5)**  
    Connect an external document repository to Data Cloud so that bulk extraction can access your contract files without uploading them to Salesforce storage.
3. **[Create a Bulk Extraction Configuration](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_configuration.htm&release=264.0.0&type=5)**  
    Define which documents to process in your connected external repository, the data to extract, and where to store the results.
4. **[Verify Bulk Extraction Results and Create a Contract Record](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_review_results.htm&release=264.0.0&type=5)**  
    Before creating contract records, validate the extracted data, such as contract details and clauses.
5. **[Change Ownership of Bulk Extraction Results](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_ownership.htm&release=264.0.0&type=5)**  
    As a Salesforce admin managing extractions for a team, assign extraction results to the appropriate users for review and contract creation by changing ownership.
6. **[Delete a Bulk Extraction Configuration](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_delete.htm&release=264.0.0&type=5)**  
    To delete a bulk extraction configuration, you must first delete all associated contract extraction results. Deleting a configuration doesn’t remove previously generated extraction results.
7. **[Considerations for Bulk Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_ref_info.htm&release=264.0.0&type=5)**  
    Understand the limits, permissions, and supported configurations for bulk extraction.

#### See Also

- [Compare Bulk and Single Document Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_compare.htm&type=5&language=en_US)
- [Considerations for Bulk Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_ref_info.htm&type=5&language=en_US)