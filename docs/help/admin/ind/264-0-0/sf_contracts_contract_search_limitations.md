---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0be73f72a6c26636e889930780fb20db0491beacab019814170cae73191ea67b
title: Contract Search Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_search_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_search_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78cedd30c493175e0444e9937d40e8be712524b593d638956187b48bf90942ea
description: Review the functional and configuration limitations that impact how contract search indexes, retrieves, and processes contract data.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Contract Search Limitations

Review the functional and configuration limitations that impact how contract search indexes, retrieves, and processes contract data.

 
| Limitation | Impact |
| --- | --- |
| Encrypted Files | Files encrypted using Shield Platform Encryption or the "Encrypt Files and Attachments" setting are not ingested or searchable by contract search. See [Shield documentation](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&type=5&language=en_US). |
| Day-0 Indexing | Only contracts created after contract search setup are indexed. Existing contracts present before setup are excluded from search results. |
| Contract Version | Search results include only the active version of a contract. Drafts, archived, or previous versions are not included. |
| Language | Contract search supports natural language queries in English only. Queries in other languages are not supported. |
| File Type | DOCX files are not supported in contract search. |
| Query Length | The query field on the contract search page accepts a maximum of 4,000 characters. Inputs exceeding this limit will be truncated or rejected. |
| Attachments | Attachments within contract document versions are not supported. |
| Companion org support | Contract Search doesn’t support querying from companion orgs that use custom dataspace configurations. |