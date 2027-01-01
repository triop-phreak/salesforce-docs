---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab8938b8c713ac04f805fd86c1cee50fa8776b3fabf8d40193afff3a4878ec8b
title: Creating a Context Section in Document Template Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_a_context_section_in_document_template_designer_382679.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_context_section_in_document_template_designer_382679.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9adc5c8f815c1489065e148e9cb5b894afcadf34d06edb19b936b06f5d6068f4
description: In a context section, you can include any text confined to this Vlocity Web Template. Context sections specify text to insert in a contract document based on context, for example, a contract header or a definitions section. You can type and format text in context sections.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Context Section in Document Template Designer

In a context section, you can include any text confined to this Vlocity Web Template. Context sections specify text to insert in a contract document based on context, for example, a contract header or a definitions section. You can type and format text in context sections.

To create a context section:

1. In the Document Template Designer, in a contract document template, click **Add New Section**.
    
    ![A screenshot of the Document Template Designer with Add new section to the far left and options for sections to the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_documentsections.jpg)
2. Click **Context**.
    
    ![On the second page of Document Template Designer where Context has been chosen as the section. Enter the section name at top right. Save section button on top right. Area to enter text center right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_contextsection.jpg)
3. Enter the section **Name**.
4. Select one or more of the following Section Properties:
    
    - To prevent users without the appropriate access from editing the section, select **Restricted**.
    - To start a new page when this section appears in the contract, select **New Page**.
    - To include the section name as a heading, select **Display Section Name**.
    - To repeat any table headers when they span multiple pages, select **Repeat Table Header in Word**.
5. Select one or more of the following Section Numbering options:
    
    - To use numbered headings, select **Auto Number**.
    - To reset the numbering when this section appears in the contract, select **Reset Auto Number**.
6. Using the rich text editor, enter and format the section content.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    In contracts, tables must have borders. You cannot use tables to mimic a document with columns.
7. To include a variable in the text, enter it in the following format:\`
    
    %%variable%%
    
    For example, `%%AccountName%%`
    
    For more information, see [Mapping Tokens in a Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5 "Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the Contract Name field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.").
8. To include this section only if one or more specific products are present, see [Conditionalizing a Section Using Product Lists](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_product_lists_382815.htm&release=264.0.0&type=5 "You can conditionalize a section to appear only if one or more products appear in the header item. Basic conditions include or exclude sections based on products.").
9. To include this section based on more advanced conditions, see [Conditionalizing a Section Using Entity Filters](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_entity_filters_382835.htm&release=264.0.0&type=5 "You can include a Vlocity Web Template section in a contract only if certain criteria are met using entity filters. The entity filter operates on the Contract Line Item object.").
10. Click **Save Section**.