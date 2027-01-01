---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5cf93a9349e78af787d88c55796f19f1176bf889d77bc23d15afe507bfc2a5f
title: Configuration of Fields for Extraction From a File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configuration_of_fields_for_extraction_from_a_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configuration_of_fields_for_extraction_from_a_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9cc69e62017293236637a00fa38ae2d22e946260d9c53f8e735edcded62d05c
description: Custom contract extraction lets you extract specific values from a file for both predefined and user-defined fields. For example, extract a payment method from a document and map it to a custom contract field. Use adaptable extraction templates with tailored prompt instructions for different use cases.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configuration of Fields for Extraction From a File

Custom contract extraction lets you extract specific values from a file for both predefined and user-defined fields. For example, extract a payment method from a document and map it to a custom contract field. Use adaptable extraction templates with tailored prompt instructions for different use cases.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

As a contract admin, you have two options to create context definitions for extraction.

- Option 1: Create a contract extraction template. The default ContractsExtractionContext context definition is cloned when you click Create Attribute Definition, and you can further customize your persistence mapping. See [Create a Contract Extraction Template for Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_contract_extraction_template_for_extraction.htm&release=264.0.0&type=5 "Create an extraction template to define the attribute mapping, context mapping, and prompt instructions that generative AI uses to extract contract details from a file. Each template must have a unique name and combination of contract object and record type.").
- Option 2: Clone the default ContractsExtractionContext context definition. Modify the persistence mapping accordingly, and then select the newly created context mapping while creating your contract extraction template. See [Clone the ContractsExtractionContext Context Definition for Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_clone_the_contractsextractioncontext_context_definition.htm&release=264.0.0&type=5 "Create a custom context definition by choosing nodes, defining their relationship, and adding attributes. These custom definitions are available under the Custom Definitions tab. You can create custom definitions by using new, extend, and clone actions. For extraction, Salesforce recommends using the clone feature to clone the default ContractsExtractionContext context definition.").

- **[Create a Contract Extraction Template for Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_contract_extraction_template_for_extraction.htm&release=264.0.0&type=5)**  
    Create an extraction template to define the attribute mapping, context mapping, and prompt instructions that generative AI uses to extract contract details from a file. Each template must have a unique name and combination of contract object and record type.
- **[Clone the ContractsExtractionContext Context Definition for Extraction](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_clone_the_contractsextractioncontext_context_definition.htm&release=264.0.0&type=5)**  
    Create a custom context definition by choosing nodes, defining their relationship, and adding attributes. These custom definitions are available under the Custom Definitions tab. You can create custom definitions by using new, extend, and clone actions. For extraction, Salesforce recommends using the clone feature to clone the default ContractsExtractionContext context definition.
- **[Add Description for User-Defined Fields](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_description_for_userdefined_fields.htm&release=264.0.0&type=5)**  
    Add descriptions for user-defined extraction fields. Each description acts as a prompt for generative AI, so precise and clear descriptions improve extraction accuracy.
- **[Manage and Test Contract Extraction Instructions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_and_test_contract_extraction_instructions.htm&release=264.0.0&type=5)**  
    Set up and refine extraction instructions for standard and custom fields. Upload PDF files to test extraction results in the Preview tab, adjust field-level instructions to improve LLM accuracy, and save the validated instructions to extraction templates for runtime use.