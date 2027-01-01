---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f81ee48f3f356f8a369ba966be5cc10f3222b2f7bf547d0e856b8b741724d0ac
title: Process Dynamic Rich Text During Client-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_process_dynamic_rich_text_during_client_side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_process_dynamic_rich_text_during_client_side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a9b5beefdf7fb3660667982819545be0a85a89d5b38751a83412adbc2cf9713
description: Using rich text tokens in a Microsoft Word document template, you can now insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The rich text token format is {{RTB_<richtexttokenname>}}, for example, {{RTB_Header}}.
products:
  - Insurance
release: "264"
---
# Process Dynamic Rich Text During Client-Side Document Generation

Using rich text tokens in a Microsoft Word document template, you can now insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The rich text token format is {{RTB\_<richtexttokenname>}}, for example, `{{RTB_Header}}`.

**Why:** Rich text tokens can be placed anywhere within a document template, such as in a paragraph, table, text box, header, or footer. Text Area (Rich) field allows you to format text using different fonts, colors, ordered and unordered lists, and hyperlinks. Rich text tokens must be placed in a new line.

- **Document Generation Font Source** is a new custom contract type setting. It specifies the source of the font used for rendering values during document generation. Enter Rich Text Editor Font or Document Font. Document Generation Font Source field is applicable only for Contract Lifecycle Management in Salesforce Industries.
- **Document Generation Font Source** is a new input parameter setting in the generations options page for LWC OmniScripts such as single-DocxLwc, multiDocxLwc, and singleDocxLwcGuestUser. It specifies the source of the font used for rendering values during document generation. Values include Rich Text Editor Font and Document Font. The default value is Rich Text Editor Font. This parameter is applicable for OmniStudio Foundation Document Generation and Contract Lifecycle Management in Salesforce Industries.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    If the document font is selected, during document generation, the application overwrites the fonts used in the Rich text field and takes the token font from the document template.

**Where:** This feature is available to all customers (new and existing) who upgrade to Summer '22.

**Who:** To design document templates, users need DocGen Designer or Contract Admin permissions. To generate documents, runtime permissions are needed.

**How:** To insert rich text into a generated document, first create custom Text Area (Rich) fields in your object (standard or custom). Add rich text content in the custom fields and format the data. Add rich text tokens in the document template, provide data mapping in the Omnistudio Data Mappers (Extract and Transform), and then generate the document with dynamic rich text.

The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make.

![The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/clm238_dynamicrichtext.png)