---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8cae377d1f17cba201e496240eb2e15bc8b8f2f6a70e1fe8e6d2cf05c9a0a2e
title: Process Dynamic Rich Text During Client-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_process_dynamic_rich_text_during_client-side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_process_dynamic_rich_text_during_client-side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56ba4e4fce4b22a1109e110a24851aa58228e5f347a1c3c5a703f6754e74857e
description: Using rich text tokens in a Microsoft Word document template, you can now insert rich text content in generated .docx and .pdf files.
products:
  - Omnistudio Document Generation
release: "264"
---
# Process Dynamic Rich Text During Client-Side Document Generation

Using rich text tokens in a Microsoft Word document template, you can now insert rich text content in generated .docx and .pdf files.

With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The rich text token format is **`{{RTB_<richtexttokenname>}}`**, for example, {{RTB\_Header}}.

**Why:** Rich text tokens can be placed anywhere within a document template, such as in a paragraph, table, text box, header, or footer. Text Area (Rich) field allows you to format text using different fonts, colors, ordered and unordered lists, and hyperlinks. Rich text tokens must be placed in a new line.

- Document Generation Font Source is a new custom contract type setting. It specifies the source of the font used for rendering values during document generation. Enter Rich Text Editor Font or Document Font. Document Generation Font Source field is applicable only for Contract Lifecycle Management in Salesforce Industries.
- Document Generation Font Source is a new input parameter setting in the generations options page for LWC Omniscripts such as single-DocxLwc, multiDocxLwc, and singleDocxLwcGuestUser. It specifies the source of the font used for rendering values during document generation. Values include Rich Text Editor Font and Document Font. The default value is Rich Text Editor Font. This parameter is applicable for Omnistudio Document Generation and Contract Lifecycle Management in Salesforce Industries.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note If the document font is selected, during document generation, the application overwrites the fonts used in the Rich text field and takes the token font from the document template.

**Where:** This feature is available to all customers (new and existing) who upgrade to Summer '22.

**Who:** To design document templates, users need DocGen Designer or Contract Admin permissions. To generate documents, runtime permissions are needed.

**How:** To insert rich text into a generated document, first create custom Text Area (Rich) fields in your object (standard or custom). Add rich text content in the custom fields and format the data. Add rich text tokens in the document template, provide data mapping in the Omnistudio Data Mappers (Extract and Transform), and then generate the document with dynamic rich text.

The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make.

![An example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm238_dynamicrichtext.png)