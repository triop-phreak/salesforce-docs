---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d70a3da4bfbc763a5703b402c43492ba0123e20fc5b288aab27ea168f79da08a
title: Creating an Item Section in the Document Template Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_an_item_section_in_the_document_template_designer_382290.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_an_item_section_in_the_document_template_designer_382290.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aca4a1abe791a8b664fc6657b2923c9ffdd356e399e87e9e27f378c12a90641a
description: An item section in a Vlocity Web Template gets data from the contract line items. Item sections specify which columns from contract line items appear in the contract document. Item sections always appear in tables.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating an Item Section in the Document Template Designer

An item section in a Vlocity Web Template gets data from the contract line items. Item sections specify which columns from contract line items appear in the contract document. Item sections always appear in tables.

All body columns must include a token, or variable. For more information about variables, see [Mapping Tokens in a Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5 "Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the Contract Name field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template."). You cannot use the rich text editor in item sections. You can create variables in item sections and map them to fields on the Contract Line Item or Contract objects. After creating the item section, you cannot edit the text. Vlocity CLM renders the text in a table. You can format the table header and rows.

To create an item section:

1. In the Document Template Designer, in a contract document template, click **Add New Section**.
    
    ![A screenshot of the Document Template Designer with Add new section to the far left and options for sections to the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_documentsections.jpg)
2. Click **Item**.
    
    ![In the second page of Document Template Designer. Enter section name at top. Save section buttons at top and bottom on the far right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_itemsection.jpg)
3. Enter the section **Name**.
4. Select one or more of the following Section Properties:
    
    - To start a new page when this section appears in the contract, select **New Page**.
    - To include the section name as a heading, select **Display Section Name**.
    - To repeat any table headers when they span multiple pages, select **Repeat Table Header in Word**.
5. Select one or more of the following Section Numbering options:
    
    - To use numbered headings, select **Auto Number**.
    - To reset the numbering when this section appears in the contract, select **Reset Auto Number**.
6. Click **Add Column**.
    
    - Use the options on the Column Header tab to format the table header row.
    - Use the options on the Column Tokens tab to format the table body.
    - Use the options on the Total Tokens tab to format totals that appear in the column.
7. Below the format tabs, construct the table.
    
    - To enter a column header, enter text in the **Enter a Column Header** box.
    - To enter the first column body cell, enter a variable in the **Enter a Column Token** box.
        
        For example %%Product%%.
    - To enter the first column total cell, enter a variable in the **Enter a Total Token** box.
    - To add another column, click the plus sign (**+**).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
        
        Note
        
        In the Omnistudio Data Mapper Transform for item section tokens, you need to append the token name with the item section name followed by a colon, <Item section name>:<token name>. For example, if the name of the item section is Item Section and the token name is Quantity; then in the Document Template Output Field you should type Item Section:Quantity.
8. Map the variables to appropriate Salesforce fields. For more information, see [Mapping Tokens in a Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5 "Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the Contract Name field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.").
9. To include this section only if one or more specific products are present, see [Conditionalize a Section Using Product Lists](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_product_lists_382815.htm&release=264.0.0&type=5 "You can conditionalize a section to appear only if one or more products appear in the header item. Basic conditions include or exclude sections based on products.").
10. To include this section based on more advanced conditions, see [Conditionalize a Section Using Entity Filters](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_entity_filters_382835.htm&release=264.0.0&type=5 "You can include a Vlocity Web Template section in a contract only if certain criteria are met using entity filters. The entity filter operates on the Contract Line Item object.").
11. If this is a JSON-based mapping template, you can conditionalize line items based on formulas. For more information, see [Conditionalizing Line Items Using Formulas](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_line_items_using_formulas_383565.htm&release=264.0.0&type=5 "You can include line items in a repeating content section or an item section in a contract only if certain criteria are met. In JSON-based mapping document templates, you can use formulas to display or hide line items in a repeating content or in an item section.").
12. Click **Save Section**.