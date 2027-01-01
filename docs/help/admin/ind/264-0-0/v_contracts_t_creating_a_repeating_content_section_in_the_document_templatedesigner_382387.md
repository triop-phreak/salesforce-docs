---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eea3986a326365acf5e15c63fde5c3603753282b056ae2cea5c969370aa042e
title: Creating a Repeating Content Section in the Document Template Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_a_repeating_content_section_in_the_document_templatedesigner_382387.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_repeating_content_section_in_the_document_templatedesigner_382387.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1fb7d00109c1bfcf9a2cd3dbfd6443ece20360850a8860e056deb4115e579ba
description: In a JSON-based mapping Vlocity Web Template, you can create the repeating content section. Use a repeating content section to display any type of repeating content. For example, you can use a repeating content section to display each line item in an order separately with its own formatting, its own unique attributes, and so on. Use the rich text editor to format the repeating content.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Repeating Content Section in the Document Template Designer

In a JSON-based mapping Vlocity Web Template, you can create the repeating content section. Use a repeating content section to display any type of repeating content. For example, you can use a repeating content section to display each line item in an order separately with its own formatting, its own unique attributes, and so on. Use the rich text editor to format the repeating content.

The repeating content section is similar to the Item section already available in object-based mapping document templates, but instead of displaying repeating items as a table, you can use any type of formatting for each repeating item.

To create a repeating content section:

1. In the Document Template Designer, in a JSON-based mapping document template, click **Add New Section**.
2. Click **Repeating Content**.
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
7. To include a variable in the text, enter it in the following format:
    
    %%variable%%
    
    For example, `%%AccountName%%`
    
    For more information, see [Mapping Tokens in a Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5 "Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the Contract Name field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    In the Omnistudio Data Mapper Transform for repeating content tokens, you need to append the token name with the repeating section name followed by a colon, <Repeating section name>:<token name>. For example, if the name of the repeating section is Repeat and the token name is UnitPrice; then in the Document Template Output Field you should type Repeat:UnitPrice.
8. In a repeating content section, you can conditionalize line items. For more information, see [Conditionalizing Line Items Using Formulas](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_line_items_using_formulas_383565.htm&release=264.0.0&type=5 "You can include line items in a repeating content section or an item section in a contract only if certain criteria are met. In JSON-based mapping document templates, you can use formulas to display or hide line items in a repeating content or in an item section.").