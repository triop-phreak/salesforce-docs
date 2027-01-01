---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c45bcbb8f229fcaf38ae52c52f75bc44b1dc0603416eea68bd2884b11cebe40a
title: Configure Fields for Extraction With Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_fields_for_extraction_with_contracts_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_fields_for_extraction_with_contracts_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75e6074a6fe52845e2aae5792391099e498449fb2bdb2e1f43dd5cbaf9473a18
description: Context Service uses extraction templates to identify and extract required field values from documents. Customizing field prompt descriptions guides generative AI to improve the accuracy of field value extraction based on predefined field mappings. These configurations apply across the Document AI, Multimodal, and Industries Einstein extraction methods.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure Fields for Extraction With Contracts AI

Context Service uses extraction templates to identify and extract required field values from documents. Customizing field prompt descriptions guides generative AI to improve the accuracy of field value extraction based on predefined field mappings. These configurations apply across the Document AI, Multimodal, and Industries Einstein extraction methods.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

1. **[Turn On Context Service for Extracting Contract Details in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_context_service_for_extracting_contract_details.htm&release=264.0.0&type=5)**  
    Grant users access to use context service to extract contract details from files. By default, the Context Service for Salesforce Contracts option is disabled.
2. **[Use Context Definitions to Extract Contract Details](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_context_definitions_to_extract_contract_details.htm&release=264.0.0&type=5)**  
    A context definition defines the relationship between nodes and attributes to access relevant data from a mapped source. Use the predefined ContractsExtractionContext definition to extract contract details from a file, or clone and customize it for your needs.
3. **[Configuration of Fields for Extraction From a File](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configuration_of_fields_for_extraction_from_a_file.htm&release=264.0.0&type=5)**  
    Custom contract extraction lets you extract specific values from a file for both predefined and user-defined fields. For example, extract a payment method from a document and map it to a custom contract field. Use adaptable extraction templates with tailored prompt instructions for different use cases.