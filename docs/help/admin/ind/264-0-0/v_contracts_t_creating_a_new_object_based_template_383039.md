---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a700f807544b5229513a26099977e4c729e4bdcea6208c4621623ca6eef7577
title: Creating a New Object-Based Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_a_new_object_based_template_383039.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_object_based_template_383039.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edda14db1b95a7a6a56e2ffdc2639b966949e646a41fcb1c3d0ec050b14878df
description: In an object-based document template, each token is mapped to a Salesforce object field. The object data is merged into the document when the document is generated. Object-based templates apply only to specific objects, such as Contract, Opportunity, Order, and Quote.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a New Object-Based Template

In an object-based document template, each token is mapped to a Salesforce object field. The object data is merged into the document when the document is generated. Object-based templates apply only to specific objects, such as Contract, Opportunity, Order, and Quote.

To create an object-based document template:

1. Follow steps 1 through 5 in [Creating a New Vlocity Web Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_vlocity_web_template_382952.htm&release=264.0.0&type=5 "Create a Vlocity web document template from scratch without using existing material."). Make sure you have selected the **Object Based** and **Contract** options.
    
    ![The Template Settings page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplate_settings_objectbasedcontract.jpg)
2. In the **Applicable Objects** area, select the object headers for which this template will be available. To create a contract template, you must select **Contract**.
3. In the **Applicable Item Types** area, select the object line items to include in the contract. To create a contract template, you must select **ContractLineItem\_\_c**.
4. To track changes using redlines, select Track Redlines. For more information, see [Enabling or Disabling Contract Redlining at the Document Template Level](https://help.salesforce.com/s/articleView?id=ind.v_contracts_enabling_or_disabling_contract_redlining_at_the_document_template_level_369129.htm&release=264.0.0&type=5 "You can enable or disable internal redlining for each document template. In the Document Template Designer, select Track Redlines.") and [Redlining a Contract Document for Web Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_redlining_a_contract_document_for_web_templates_379253.htm&release=264.0.0&type=5 "Vlocity CLM tracks changes using redlines for internal use at your company. This helps you track changes that have been made to a contract while you are internally customizing the contract. Vlocity CLM tracks every change that anyone at your company makes to any contract.").
    
    Attention
    
    CLM supports this feature only internally at your company. It isn't supported for you to use externally with your customers.
5. If the contract requires a signature before it moves to the next stage, select **Signature Required**.
6. To allow a template to be used for all contract types, in the **Restrict Template to Contract Types** area, select **All Contract Types**.
    
    ![Screen that shows Is Signature Required with the next line including a text box that indicates the signature is required. Following dropdown is Restrict Template to Contract Types.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplate_settings_contracttypes.jpg)
7. To restrict a template to specific contract types, follow these steps:
    1. Clear the **All Contract Types** check box.
    2. Search for the appropriate contract type.
8. After setting the remaining template settings, you can edit the template's default styles. For more information, see [Formatting a Web Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_formatting_a_web_template_383205.htm&release=264.0.0&type=5 "In Vlocity Web Templates, there are three levels of headings available in a contract document based, and you can choose how to format them. You can also change the font for the contract document body.").
9. Follow steps 8 through 12 in [Creating a New Vlocity Web Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_vlocity_web_template_382952.htm&release=264.0.0&type=5 "Create a Vlocity web document template from scratch without using existing material.").