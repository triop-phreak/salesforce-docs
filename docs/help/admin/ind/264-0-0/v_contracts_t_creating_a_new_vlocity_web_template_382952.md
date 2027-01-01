---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d90d4405a0ee81a9b8d6c393916845ac6823d3520891de5f9c74de91a56415f
title: Create and Activate Vlocity Web Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_a_new_vlocity_web_template_382952.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_vlocity_web_template_382952.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 376335c95ea833facd1bba69cf69c5643248b1d1d9d5009d02e712bf09a5c9fd
description: Create a Vlocity web document template from scratch without using existing material.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Create and Activate Vlocity Web Template

Create a Vlocity web document template from scratch without using existing material.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note If you encounter an error while activating your Web template, it may be because the DisableNotifyNewTemplateVersion custom setting is set to No in your org. If row count in your template exceeds 50,000, activation fails due to an Apex guardrail. To resolve this, set DisableNotifyNewTemplateVersion to Yes, and then activate the template. This setting is available under [Contract Management Configuration Setup](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_contract_management_custom_settings_368720.htm&type=5&language=en_US).

To create a Web document template:

1. Using the App Launcher, go to **Vlocity Document Template**.
2. Click **New**.
3. Enter a **Name**.
    
    ![Start new template screen. Template settings on left hand column with the first field being the name of the template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_web_template.png)
4. From the **Template Type** list, select **Vlocity Web Template**.
5. From the **Language** list, select your preferred language.
    
    Default language is set to English.
6. From the **Token Mapping** list, select the source for document variables, or tokens. For more information, see [Mapping Tokens in a Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5 "Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the Contract Name field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.").
    
    - To map tokens to fields on Salesforce objects, select **Object Based**.
    - To map tokens to information from a JSON data source, select **JSON Based**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Using Document Generation in Vlocity Government, you can’t use object-based templates. You must use JSON-based templates. Object-based templates apply only to specific objects, such as Contract, Opportunity, Order, and Quote.
7. From the **Usage Type** list, select what this template is used for. To use this template for contracts, select **Contract**.
    
    You can use the usage type as a filter in Omniscripts or custom user interfaces to filter document templates so that only the templates that apply to a particular task are displayed.
    
    If the tokens in this document template are JSON-based, the usage type specifies that the document template is used for contract management. For documents with JSON-based tokens, you can further categorize the template to belong to all contract types or a list of specified contract types.
8. The remaining template settings depend on whether you chose **Object Based** or **JSON Based** in step 6.
    
    - If you chose **Object Based**, go to [Creating a New Object-Based Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_object_based_template_383039.htm&release=264.0.0&type=5 "In an object-based document template, each token is mapped to a Salesforce object field. The object data is merged into the document when the document is generated. Object-based templates apply only to specific objects, such as Contract, Opportunity, Order, and Quote.").
    - If you chose **JSON Based**, go to [Creating a New JSON-Based Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_json_based_template_383090.htm&release=264.0.0&type=5 "In JSON-based document templates, data in JSON format can come from any source and can be mapped to tokens using Omnistudio Data Mapper, Omniscript, Apex code, or other available tools. The data is merged into the document when you generate the document.").
9. After setting the remaining template settings, you can edit the template's default styles. For more information, see [Format a Document Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_formatting_a_web_template_383205.htm&release=264.0.0&type=5 "In Vlocity Web Templates, there are three levels of headings available in a contract document based, and you can choose how to format them. You can also change the font for the contract document body.").
10. Click **Save Template Details**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    You can’t add sections to a document template until you save the template.
11. Add sections to the document template. For more information, see [Creating a Document Template Section in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_document_template_section_in_clm_382123.htm&release=264.0.0&type=5 "To generate documents, Web templates use different document sections that you set up to create one document.").
12. To activate the template, click **Activate**.
13. Click **Save All Sections**.
14. If you click **Activate**, the **Save Template Details** message opens. Click **Yes, Save Template**.

- **[Creating a New Object-Based Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_object_based_template_383039.htm&release=264.0.0&type=5)**  
    In an object-based document template, each token is mapped to a Salesforce object field. The object data is merged into the document when the document is generated. Object-based templates apply only to specific objects, such as Contract, Opportunity, Order, and Quote.
- **[Creating a New JSON-Based Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_new_json_based_template_383090.htm&release=264.0.0&type=5)**  
    In JSON-based document templates, data in JSON format can come from any source and can be mapped to tokens using Omnistudio Data Mapper, Omniscript, Apex code, or other available tools. The data is merged into the document when you generate the document.