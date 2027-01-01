---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bf476dfaf694f7c3a331faaa92f1a87cd9bd6e4dc6aa61f6e8120c888aed5ba
title: Creating a New JSON-Based Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_a_new_json_based_template_383090.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_json_based_template_383090.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ec718c7f682de8167ee9bffa6d160d6309bf1ebe1c8fb7728a9f97f6702d632
description: In JSON-based document templates, data in JSON format can come from any source and can be mapped to tokens using Omnistudio Data Mapper, Omniscript, Apex code, or other available tools. The data is merged into the document when you generate the document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a New JSON-Based Template

In JSON-based document templates, data in JSON format can come from any source and can be mapped to tokens using Omnistudio Data Mapper, Omniscript, Apex code, or other available tools. The data is merged into the document when you generate the document.

For more information about JSON-based mapping document templates, see [Understanding JSON-Based Mapping Contract Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_understanding_json_based_mapping_contract_templates_383469.htm&release=264.0.0&type=5 "Tokens, also known as variables, defined in the document template sections or inherited from clauses, can be bound to Salesforce object fields or input JSON data. The data is merged into document template sections when the final contract document is generated.").

The Data Mapper bundle mapping is optional. You must provide the mapping if you do not use Data Mapper to map tokens. The Apex method to fetch all the tokens for a given template is `DRDocTemplateIntegrationUtilityService.getAllTokensForJSONBasedTemplate(Id templateId)`.

To create a JSON-based document template:

1. Follow steps 1 through 5 in [Creating a New Vlocity Web Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_vlocity_web_template_382952.htm&release=264.0.0&type=5 "Create a Vlocity web document template from scratch without using existing material.") . Make sure you have selected the **JSON Based** and **Contract** options.
2. (Optional) Enter a **Mapping Data Mapper Bundle Name**.
3. (Optional) Enter a **Data Extract Data Mapper Bundle Name**.
4. (Optional) To generate a Microsoft Word document from this template, enter a **Word Document Template Name**.
    
    To use a static resource document, enter the exact name of the Static Resource Document in the Word Document Template Name field. The name you provide in the Word Document Template Name field must match the name of the static resource exactly for the template to work correctly.
5. To show tokens that have not been mapped, select **Display Unmapped Tokens**.
    
    If a token is not mapped, when **Display Unmapped Tokens** is selected, the token appears as %%tokenname%% in the output document. If **Display Unmapped Tokens** is not selected, the space for the token is left blank.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    If a token is mapped and the data is null, Vlocity CLM can replace it with empty string.
6. To extract the tokens in an embedded template, select **Extract Embedded Template Tokens**.
    
    If you select this, CLM extracts tokens from embedded child templates into the mapping Data Mapper of this template. You must map these extract tokens in the Data Mapper.
7. To allow a template to be used for all contract types, in the **Restrict Template to Contract Types** area, select **All Contract Types**.
    
    ![Screen that shows Is Signature Required with the next line including a text box that indicates the signature is required. Following dropdown is Restrict Template to Contract Types.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplate_settings_contracttypes.jpg)
8. To restrict a template to specific contract types, follow these steps:
    1. Clear the **All Contract Types** check box.
    2. Search for the appropriate contract type.
9. After setting the remaining template settings, you can edit the template's default styles. For more information, see [Formatting a Web Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_formatting_a_web_template_383205.htm&release=264.0.0&type=5 "In Vlocity Web Templates, there are three levels of headings available in a contract document based, and you can choose how to format them. You can also change the font for the contract document body.").
10. Follow steps 8 through 12 in [Creating a New Vlocity Web Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_vlocity_web_template_382952.htm&release=264.0.0&type=5 "Create a Vlocity web document template from scratch without using existing material.").