---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d60650a24acaf65c4a24a3f4b3d7e31a22fa63338de34d30c60c8470c926bfa1
title: Create a Contract Extraction Template for Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_a_contract_extraction_template_for_extraction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_a_contract_extraction_template_for_extraction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e927b576fc3aae3f8acb93afcb3bbda27e683c87ddc64b45d961e59e3e22b7e
description: Create an extraction template to define the attribute mapping, context mapping, and prompt instructions that generative AI uses to extract contract details from a file. Each template must have a unique name and combination of contract object and record type.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Contract Extraction Template for Extraction

Create an extraction template to define the attribute mapping, context mapping, and prompt instructions that generative AI uses to extract contract details from a file. Each template must have a unique name and combination of contract object and record type.

If you have user-defined fields in the custom context definition, ensure the contract record has corresponding fields for mapping.

You can use the cloned ContractsExtractionContext context definition as is or customize the cloned context definition to fit your needs. For this illustration, the assumption is that no active context definitions are available. If you get an error, see this [knowledge article](https://help.salesforce.com/s/issue?id=a02Ka00000kWJvkIAG).

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To create an extraction template: | Context Service Admin |

1. To create an extraction template, from Setup, in the Quick Find box, enter Contract Lifecycle Management, and then select **Contracts AI**.
2. Click **Create Extraction Template**.
3. Complete these fields.
    1. Template Name: A name for the extraction template.
    2. Target Object: Select **Contract**.
    3. Record Type: The record type associated with the Contract object. For example, Contract Lifecycle Management.
4. Click **Next**.
5. To define the user-defined fields that you want to extract from the file and map those fields to the contract fields, create an attribute definition.
    
    ![The newly created extraction template opens. You must define the attribute definition and context mapping.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extraction_template_1.png)
    
    1. Click **Create Attribute Definition**.
        
        The standard custom definition ContractsExtractionContext is cloned.
    2. Click **OK** on the message.
        
        The cloned context definition opens. The Attribute Definition and Context Mapping are populated with the cloned definition and mapping. In the Extraction Template Details window, the Document (Attribute) Fields tab lists the seven predefined context definition mapping field details, while the Additional Field Mapping tab is empty.
    3. To view the seven predefined fields for extraction, click the down arrow next to the DocExtrctPersistenceMapping and select **Input Mapping**.
    4. Click **Cancel** to close the window.
6. To add user-defined fields to the persistence mapping.
    1. Click **Edit**.
    2. Click **Next** twice.
    3. Click **Add Attributes**.
    4. Specify the attribute details such as Attribute Name, Type, and Data Type.
    5. Click **Next**.
    6. Save your changes.
7. To map the newly added user-defined fields to the contract fields for data extraction, complete these actions.
    1. Click **Map Data**.
    2. Select **Edit** next to the persistence mapping.
    3. Click **Map**.
        
        You’re directed to Context Mapping’s builder page to begin mapping your nodes and attributes. You can map the contract fields to the document’s predefined and user-defined fields.
    4. Map the fields on the Contract object with the ContractCache fields. See [Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US).
    5. Save your changes.
8. After you define your context definition, its structure, and its mapping, activate your context definition.
9. To add prompt descriptions for the newly added fields, go back to the extraction template details page. See .
10. In the context mapping section, select the persistence mapping that you want to use.
11. To modify the persistence mapping.
    1. Click **Edit Context Mapping**.
    2. Use the dropdown edit action to modify the persistence mappings.
12. Save your changes on the extract template details page.

**See Also**

[Add Description for User-Defined Fields](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_description_for_userdefined_fields.htm&release=264.0.0&type=5 "Add descriptions for user-defined extraction fields. Each description acts as a prompt for generative AI, so precise and clear descriptions improve extraction accuracy.")

[Extract Contract Details and Clauses with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf-contracts_extract_contract_details_and_clauses_with_contracts_ai.htm&release=264.0.0&type=5 "Use Contracts AI to identify and extract contract details and clauses from a PDF. You can initiate multiple extractions simultaneously. The in-app notification shows the success or failure of the contract extraction and when an extracted clause is added to the clause library.")