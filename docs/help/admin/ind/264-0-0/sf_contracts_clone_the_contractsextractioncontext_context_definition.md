---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b87408809996066b8c6f8c588cf88e497ff380f5366b9712e4a0df7da7410081
title: Clone the ContractsExtractionContext Context Definition for Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_clone_the_contractsextractioncontext_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_clone_the_contractsextractioncontext_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 976ade675f0fc74d1db14ab7cf1f4bc03e7522ece68d3a335f145f1db0a8c449
description: Create a custom context definition by choosing nodes, defining their relationship, and adding attributes. These custom definitions are available under the Custom Definitions tab. You can create custom definitions by using new, extend, and clone actions. For extraction, Salesforce recommends using the clone feature to clone the default ContractsExtractionContext context definition.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Clone the ContractsExtractionContext Context Definition for Extraction

Create a custom context definition by choosing nodes, defining their relationship, and adding attributes. These custom definitions are available under the Custom Definitions tab. You can create custom definitions by using new, extend, and clone actions. For extraction, Salesforce recommends using the clone feature to clone the default ContractsExtractionContext context definition.

If you’ve user-defined fields in the custom context definition, ensure the contract record has corresponding fields for mapping. If you get an error, see this [knowledge article](https://help.salesforce.com/s/issue?id=a02Ka00000kWJvkIAG).

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To clone a default context definition: | Context Service Admin |

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. Click the down arrow next to the ContractsExtractionContext context definition, and then select **Clone**.
3. Enter a name for your custom definition, and then save your changes.
    
    The seven predefined fields under attributes fields get cloned.
4. To edit the custom context definition you created:
    1. Go to the **Custom Definitions** tab.
    2. Click **Edit** next to the cloned context definition mapping.
    3. Modify the context definition details, if required, and then click **Next**.
    4. Click **Next**.
5. To add contract details that you want to extract from the document.
    1. Click **Add Attributes**.
    2. Specify the attribute details such as Attribute Name, Type, and Data Type.
    3. Click **Next**.
    4. Save your changes.
6. To map the newly added user-defined fields to the contract fields for data extraction.
    
    This mapping is essential for persisting data by transferring extracted data from the cache to contract fields, enabling the creation of Contract records.
    
    1. Click the custom context definition.
    2. Click **Map Data**.
    3. Select **Edit** next to the persistence mapping.
    4. Click **Map**.
        
        You’re directed to Context Mapping’s builder page to begin mapping your nodes and attributes. You can map the contract fields to the document’s predefined and user-defined fields.
    5. Map the fields on the contract object with the ContractCache fields. See[Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US).
    6. Save your changes.
7. To activate your context definition, click the down arrow and select **Activate**.
8. To create an extraction template.
    1. From Setup, in the Quick Find box, enter Contract Lifecycle Management, and then select **Contracts AI**.
    2. Click **Create Extraction Template**.
    3. Complete these fields: Template Name, Target Object: **Contract**, and Record Type.
    4. Click **Next**.
    5. In the **Attribute Definition** field, select the custom context definition that you created.
    6. In the **Context Mapping** field, select the corresponding custom persistence mapping that you created for the context definition in the previous step.
    7. To add prompt descriptions for the newly added user-defined fields, click the **Additional Field Mapping** tab. See [Add Description for User-Defined Fields](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_description_for_userdefined_fields.htm&release=264.0.0&type=5 "Add descriptions for user-defined extraction fields. Each description acts as a prompt for generative AI, so precise and clear descriptions improve extraction accuracy.").
    8. To modify the persistence mapping, click **Edit Context Mapping**. Then use the dropdown edit action to modify the persistence mappings.
    9. Save your changes.

**See Also**

[Extract Contract Details and Clauses with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf-contracts_extract_contract_details_and_clauses_with_contracts_ai.htm&release=264.0.0&type=5 "Use Contracts AI to identify and extract contract details and clauses from a PDF. You can initiate multiple extractions simultaneously. The in-app notification shows the success or failure of the contract extraction and when an extracted clause is added to the clause library.")