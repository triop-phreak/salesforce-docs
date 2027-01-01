---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ada9dc26f4c7403266c38dc4308484a4cdd1d3489bb767fd3bd0036bb52a788
title: Process Dynamic Rich Text During Client-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_process_dynamic_rich_text_during_client_side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_process_dynamic_rich_text_during_client_side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd3485753ded56905ec89163dde7ba3b905dba88f32cc05a4fb22a7fc6c1d843
description: Using rich text tokens in a Microsoft Word document template, you can now insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The rich text token format is {{RTB_<richtexttokenname>}}, for example, {{RTB_Header}}.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Process Dynamic Rich Text During Client-Side Document Generation

Using rich text tokens in a Microsoft Word document template, you can now insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The rich text token format is {{RTB\_<richtexttokenname>}}, for example, `{{RTB_Header}}`.

Why: Rich text tokens can be placed anywhere within a document template, such as in a paragraph, table, text box, header, or footer. Text Area (Rich) field allows you to format text using different fonts, colors, ordered and unordered lists, and hyperlinks. Rich text tokens must be placed in a new line.

- **Document Generation Font Source** is a new custom contract type setting. It specifies the source of the font used for rendering values during document generation. Enter Rich Text Editor Font or Document Font. Document Generation Font Source field is applicable only for Contract Lifecycle Management in Salesforce Industries.
- **Document Generation Font Source** is a new input parameter setting in the generations options page for LWC Omniscripts such as single-DocxLwc, multiDocxLwc, and singleDocxLwcGuestUser. It specifies the source of the font used for rendering values during document generation. Values include Rich Text Editor Font and Document Font. The default value is Rich Text Editor Font. This parameter is applicable for Omnistudio Foundation Document Generation and Contract Lifecycle Management in Salesforce Industries.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    If the document font is selected, during document generation, the application overwrites the fonts used in the Rich text field and takes the token font from the document template.

Where: This feature is available to all customers (new and existing) who upgrade to Summer '22.

Who: To design document templates, users need DocGen Designer or Contract Admin permissions. To generate documents, runtime permissions are needed.

How: To insert rich text into a generated document, first create custom Text Area (Rich) fields in your object (standard or custom). Add rich text content in the custom fields and format the data. Add rich text tokens in the document template, provide data mapping in the Omnistudio Data Mappers (Extract and Transform), and then generate the document with dynamic rich text.

The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make.

![The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicrichtext.png)

## See Also

[Dynamic Rich Text for Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_dynamic_rich_text_for_client_side_document_generation.htm&release=264.0.0&type=5 "Using rich text tokens in a Microsoft Word document template, you can insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The product details are stored in a rich text field of a Salesforce object.")