---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8503971ba00846a0bf02f9fa379fecc363822a6f219256fb56eef4ece9ce5adc
title: Extract Contract Data from External Repositories in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sf_contracts_bulk_data_extract_from_mutliple_contract_docs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_bulk_data_extract_from_mutliple_contract_docs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 020e066f677c131170486f537eb1383d67351ac518070f0c26d6977d9c622aae
description: Extract contract fields and clauses from large volumes of documents stored in external repositories, such as Amazon S3 and Google Cloud Storage, without copying files to Salesforce. Submit multiple documents in a single request and process them through an extraction pipeline designed for contracts created outside of Salesforce. Define prompt-based descriptions in extraction templates to extract metadata and clauses from contract details. Select the appropriate processing pipeline, such as Document AI for smaller files or Intelligent Extraction for large documents, and review the results in bulk extraction reports.
products:
  - Cross Cloud
release: "262"
---
# Extract Contract Data from External Repositories in Bulk

Extract contract fields and clauses from large volumes of documents stored in external repositories, such as Amazon S3 and Google Cloud Storage, without copying files to Salesforce. Submit multiple documents in a single request and process them through an extraction pipeline designed for contracts created outside of Salesforce. Define prompt-based descriptions in extraction templates to extract metadata and clauses from contract details. Select the appropriate processing pipeline, such as Document AI for smaller files or Intelligent Extraction for large documents, and review the results in bulk extraction reports.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced, Salesforce Contracts, or Salesforce Foundations - Entitlements license.

**Who:** To set up bulk extraction, you need the CLM Admin User, DocGen Designer, Contracts AI User, and Data Cloud Architect permission set licenses. To run bulk extraction, users need the CLM Runtime User, DocGen User, Contracts AI User, Clause User (optional), and Data Cloud User permission set licenses.

**Why:** Companies store large volumes of contracts in external systems and often work with documents that don’t follow standard templates. Individual document processing increases the effort required for contract creation and can lead to inaccurate reporting, revenue loss, and decentralized management. Bulk extraction processes multiple documents at the same time and uses AI-based pipelines to extract structured data from unstructured formats such as PDFs, helping teams start managing contracts in Salesforce faster.

**How:** From the Contract AI setup page, create a bulk extraction configuration. Connect an external repository, select extraction templates that define prompt-based metadata and clause extraction, and select the processing pipeline based on document size and type. Submit the extraction job and review the results from the Contract Extraction Result records.

#### See Also

- [_Salesforce Help_: Bulk Extraction with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_overview.htm&language=en_US&type=5)