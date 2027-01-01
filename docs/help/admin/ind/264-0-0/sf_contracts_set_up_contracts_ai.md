---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3030f07c5322bf4be8fec50c8f724b30f3c41a7b8339cfc2b9d4f90978275b92
title: Set Up Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_set_up_contracts_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_contracts_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5259a65889843252d0c88500e065471eecb90430bb8b51289825802953f6579f
description: Enable generative AI settings and set up use case configurations to activate the standard action flows that extract and generate clauses from your contract.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Contracts AI

Enable generative AI settings and set up use case configurations to activate the standard action flows that extract and generate clauses from your contract.

## Prerequisites

Assign the appropriate Contracts, Microsoft 365 Word, and Clause permission sets and the appropriate Contracts AI, and Einstein licenses.

For more information, see:

- [Permission Set Licenses for Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_contracts_ai.htm&release=264.0.0&type=5 "You need a combination of licenses to use Contracts AI.")
- [Personas and Permission Set Licenses for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_salesforce_contracts_.htm&release=264.0.0&type=5 "Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do in Salesforce Contracts. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.")

## Next Steps

After you assign permission sets and licenses, follow these instructions to complete the Contracts AI setup.

1. **[Compare Bulk and Single Document Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_compare.htm&release=264.0.0&type=5)**  
    Single-file extraction works well for new contracts that arrive individually. You upload a file directly to Salesforce and extract data from it immediately. Bulk extraction processes documents from an external repository connected through Data Cloud. The documents stay in the external repository and aren’t uploaded to Salesforce storage. Use bulk extraction to digitize a large volume of contracts.
2. **[Single Document Extraction with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_overview.htm&release=264.0.0&type=5)**  
    Identify and extract contract fields and clauses from documents by using context definitions, prompts, and system-applied extraction methods. Use prompts and prompt templates to define the extraction logic.
3. **[Bulk Extraction with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_overview.htm&release=264.0.0&type=5)**  
    Process documents directly from external repositories without uploading each file individually. Use Data Cloud and Document AI to extract large volumes of contract data and convert unstructured data into structured records. Create templates to define which contract fields and clauses to extract.
4. **[Turn On Clause Generation in Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_clause_generation_enable.htm&release=264.0.0&type=5)**  
    Generate clause content by using Contracts AI. The standard prompt template runs automatically during clause generation and defines how content is generated.