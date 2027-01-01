---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 728626a2e83a43141070b69f896f2802ec68fa5e80861e8cb334aa668a575bd8
title: Dynamic Rich Text for Client-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_dynamic_rich_text_for_client_side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_dynamic_rich_text_for_client_side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c9f9a77cbfe21fa3499fd818b170050e23829fa25cb997dce6877189b0d3538
description: Using rich text tokens in a Microsoft Word document template, you can insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The product details are stored in a rich text field of a Salesforce object.
products:
  - Omnistudio Document Generation
release: "264"
---
# Dynamic Rich Text for Client-Side Document Generation

Using rich text tokens in a Microsoft Word document template, you can insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The product details are stored in a rich text field of a Salesforce object.

The rich text token must start with RTB\_. The token format is **{{RTB\_<richtexttokenname>}}**, for example, {{RTB\_HeaderRichText}}. Place rich text tokens anywhere within a document template, such as in a paragraph, table, text box, header, or footer. Rich text tokens must be placed in a new line. In Text Area (Rich) field, you can undo, redo, bold, italicize, underline, strike-out, modify alignment, add a numbered or non-numbered list, indent, outdent, and hyperlinks.

The rich text field supports right-to-left languages, and custom fonts for client-side generation. Rich text can pass through the rich text tokens using Omnistudio Data Mapper Transform, Custom Class, and Omniscripts.

The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make.

![The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/document_generation/images/clm238_dynamicrichtext.png)

- **Document Generation Font Source** is a custom contract type setting. It specifies the source of the font used for rendering values during document generation. Document Generation Font Source field is applicable only for Contract Lifecycle Management in Salesforce Industries.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note Using the App Launcher access Contract Types, click Default, and go to the Related tab. Open the Document Generate Font Source Setting, and enter Rich Text Editor Font or Document Font.
- **Document Generation Font Source** is an input parameter setting in the generations options page for LWC Omniscripts such as single-DocxLwc, multiDocxLwc, and singleDocxLwcGuestUser. It specifies the source of the font used for rendering values during document generation. Values include Rich Text Editor Font and Document Font. The default value is Rich Text Editor Font. This parameter is applicable for Omnistudio Document Generation and Contract Lifecycle Management in Salesforce Industries.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)
    
    Note
    
    If the document font is selected during document generation, the application overwrites the fonts used in the rich text field and takes the token font from the document template.

To insert rich text into a generated document:

Attention Salesforce recommends one-to-one mapping, that is, map a rich text token in the document template to a single rich text field in the object.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

example

Rich Text Token Mapping

If the same rich text token is used more than once in a document template and the rich text field has a numbered list. The numbering of the second instance of the numbered list doesn't start at 1. Instead, it shows as a continued numbered list in the generated document as shown in the image.

![This image shows the numbering of the second instance of the numbered list doesn't start at 1. Instead, it shows as a continued numbered list in the generated document because the same rich text token was used twice and the rich text field has a numbered list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/resources-product/images/doc_gen/clm238_richtext_recommendation.png)

1. **[Create Custom Rich Text Fields for Your Object in Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_custom_rich_text_fields_in_your_object.htm&release=264.0.0&type=5)**  
    You can create a custom rich text field for any object. Map the rich text field in your object using Omnistudio Data Mappers to render the rich text content in the generated document.
2. **[Add Content in a Rich Text Field in Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_add_content_in_the_rich_text_field.htm&release=264.0.0&type=5)**  
    After you create a custom rich text field in an object, add and format the content. You can undo, redo, bold, italicize, underline, strike-out, add a hyperlink, modify alignment, add a numbered or non-numbered list, indent, and outdent.
3. **[Map Rich Text Tokens in Omnistudio Data Mapper for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_map_rich_text_tokens_in_the_dataraptors.htm&release=264.0.0&type=5)**  
    Use rich text tokens in Microsoft Word document templates, to insert rich text content in the generated DOCXand PDF files. The rich text token format is {{RTB\_<richtexttokenname>}}, for example, {{RTB\_Header}}.