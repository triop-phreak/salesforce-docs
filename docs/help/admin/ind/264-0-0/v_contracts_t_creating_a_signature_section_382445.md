---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95629352b2628b5b3035ae29f8ac69a3d7e5d1baa08436822ea226143cae7fea
title: Creating a Signature Section
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_a_signature_section_382445.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_signature_section_382445.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e6e11c6748fb9343b31e80185b101fee222732c1a2f3aef040f51bab0ee1194
description: Signature sections indicate the place to obtain contract document signatures. The signature tokens, a part of the DocuSign integration, can be inserted into the signature section as part of the text. DocuSign recognizes these tokens when the contract document is sent to DocuSign to manage the eSignature process.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Signature Section

Signature sections indicate the place to obtain contract document signatures. The signature tokens, a part of the DocuSign integration, can be inserted into the signature section as part of the text. DocuSign recognizes these tokens when the contract document is sent to DocuSign to manage the eSignature process.

If you add a signature section to a contract document template, and drag and drop that section to change its sequence to number one before you save it, you may receive an error message stating that the section has not been saved. Then, you cannot insert a signature. The only workaround is to delete the section and add it again. Remember to save sections before you resequence them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

Signature sections apply only to Vlocity Web Templates. In , to add signatures to a Microsoft Word or Microsoft PowerPoint document template, see [Inserting DocuSign Signature Tags](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_inserting_docusign_signature_tags_380498.htm&release=264.0.0&type=5 "In Vlocity Web Templates, you can create signature sections. In Vlocity Document Templates based on Microsoft Word or Microsoft PowerPoint documents, you must insert the DocuSign signature tags directly into the Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) file.").

To create a signature section:

1. In the Document Template Designer, in a contract document template, click **Add New Section**.
    
    ![A screenshot of the Document Template Designer with Add new section to the far left and options for sections to the right.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_documentsections.jpg)
2. Click **Signature**.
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
7. To insert signature tokens, click **Insert Signature**.
    
    The **Pick an Anchor String and Signer Role** dialog box opens.
8. Select the **Anchor String**.
    
    The anchor string maps the DocuSign anchor tab type and the anchor string user to use in a contract document. When DocuSign sends a contract document with the anchor string, DocuSign places the correct anchor tab in the place of the anchor string and direct user signature action. The default anchor string is `vlc*`, but you can change it. You can include other DocuSign tabs.
    
    ![Pick an Anchor String and Signer Role Screen with a choice of Anchor Strings. Insert and close buttons on left bottom of window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_pickanchorstring.jpg)
9. Select a **Signer Role**.
    
    Signer roles create different anchor strings for multiple document recipients. The sequence of the signer roles is important. The first signer role is the first recipient, the second signer role is the second recipient, and so on.
    
    ![Pick an Anchor String and Signer Role Screen with an Anchor String chosen and a choice of Signer Roles.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_pickanchorstringsignerrole.jpg)
10. Click **Insert**.
11. To include a variable in the text, enter it in the following format:
    
    %%variable%%
    
    For example, `%%AccountName%%`
    
    For more information, see [Mapping Tokens in a Section](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_mapping_tokens_in_a_section_383691.htm&release=264.0.0&type=5 "Tokens, also known as variables, contain are placeholders for information from Salesforce fields or an input JSON source data structure. For example, you can insert a contact token that retrieves data from the Contract Name field or from a Omnistudio Data Mapper. Vlocity CLM generates the contract document by merging mapped contract data into the template, replacing tokens, and applying conditional logic to each contract section in the template.").
12. To include this section only if one or more specific products are present, see [Conditionalize a Section Using Product Lists](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_product_lists_382815.htm&release=264.0.0&type=5 "You can conditionalize a section to appear only if one or more products appear in the header item. Basic conditions include or exclude sections based on products.").
13. To include this section based on more advanced conditions, see [Conditionalize a Section Using Entity Filters](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_entity_filters_382835.htm&release=264.0.0&type=5 "You can include a Vlocity Web Template section in a contract only if certain criteria are met using entity filters. The entity filter operates on the Contract Line Item object.").