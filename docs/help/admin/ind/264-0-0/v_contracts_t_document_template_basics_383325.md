---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b47cdfddf37ad5f6307f3e5a96857e5f0ff4517c9a56cbe8f6479cff2e5e2115
title: Document Template Basics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_document_template_basics_383325.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_document_template_basics_383325.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d50c6297cc1cb7f7323f5cf5be70a4781b5742a45a735fd30231903ec4b222b7
description: In this section, you will see how to create, clone, map, update, activate document templates.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Document Template Basics

In this section, you will see how to create, clone, map, update, activate document templates.

- **[Contract Lifecycle Management Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_contract_lifecycle_management_templates_383328.htm&release=264.0.0&type=5)**  
    Templates work with Omniscripts to create an attractive end-user experience. CLM contains the following templates:
- **[Contract Document Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_contract_document_templates_383432.htm&release=264.0.0&type=5)**  
    A contract document template defines the structure, content, and format of a contract document. Document template content can come from predefined clauses in the clause library, Salesforce objects such as Contract and Contract Line Item, or input JSON data. Content is merged into the contract document during document generation.
- **[Creating a New Document Template Version](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_document_template_version_383597.htm&release=264.0.0&type=5)**  
    When you create a new version of a contract document template, contracts that use the previous template version will not change. Changes apply only to new contracts created using the new document template version.
- **[Cloning a Document Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_cloning_a_document_template_383629.htm&release=264.0.0&type=5)**  
    You can clone an active template to create a new template. How you clone a template depends on which Vlocity application and version you are using.
- **[Mapping Tokens in a Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5)**  
    Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the **Contract Name** field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.
- **[Updating a Document Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_updating_a_document_template_383735.htm&release=264.0.0&type=5)**  
    Templates are versioned and only one version can be active at a time. You can’t update an active template. To update an active template, you must either deactivate it or create a new version.
- **[Activating a Contract Document Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_activating_a_contract_document_template_383763.htm&release=264.0.0&type=5)**  
    You must save a contract document template before you can activate it. When you use a document template in a contract, you cannot deactivate the template. You must create a new document template version.
- **[Customizing the Generic Document Generation Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_customizing_the_generic_document_generation_omniscript.htm&release=264.0.0&type=5)**  
    The Generic Document Generation Omniscript applies to JSON-based templates only. Read about each step and how Vlocity designed the Omniscript to work. You can clone and modify it as needed, and launch it from any page or from any record.
- **[Exporting and Importing Contract Document Templates from One Org to Another](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_exporting_and_importing_contract_document_templates_from_one_org_toanother_383950.htm&release=264.0.0&type=5)**  
    You can export a document template from one org and import it into another org. There are some limits to this functionality: