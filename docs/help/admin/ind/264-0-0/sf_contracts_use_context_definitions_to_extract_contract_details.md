---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d66f5e44844fded76617c8316e4d92741a7d774cf15e66dca37c9475aeb9a436
title: Use Context Definitions to Extract Contract Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_use_context_definitions_to_extract_contract_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_context_definitions_to_extract_contract_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7fe222e2095e915c0d726e848cb7f86fc58aa7020b077d88ab2276d5c13273c
description: A context definition defines the relationship between nodes and attributes to access relevant data from a mapped source. Use the predefined ContractsExtractionContext definition to extract contract details from a file, or clone and customize it for your needs.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Use Context Definitions to Extract Contract Details

A context definition defines the relationship between nodes and attributes to access relevant data from a mapped source. Use the predefined ContractsExtractionContext definition to extract contract details from a file, or clone and customize it for your needs.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

## See Also

[View, Edit, and Delete Saved Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_saved_context_definitions.htm&type=5&language=en_US)

[Clone Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_clone_context_definitions.htm&type=5&language=en_US)

- **[View the Standard ContractsExtractionContext Mapping](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_the_standard_contractsextractioncontext_mapping.htm&release=264.0.0&type=5)**  
    After you turn on the Context Service for Salesforce Contracts setting, the default ContractsExtractionContext mapping is available. Use the predefined definition to extract contract details from a file. The definition includes a default DocExtrctPersistenceMapping that persists data by pushing the extracted document data from the document into the contract fields.