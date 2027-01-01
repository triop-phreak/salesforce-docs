---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5c9aaac55cdaf0694233d46eaf25f7e178bb51b8cac1ecc3990595c3d8eac6b
title: Dynamic Rich Text for Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_dynamic_rich_text_for_server-side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_dynamic_rich_text_for_server-side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 866daaf27700647b9db981a1fc6c36cc9fe9830c9567d5ba53d036a1b2a88f9c
description: Use rich text tokens in a Microsoft Word document template to insert rich text content in the generated DOCX and PDFfiles. With dynamic rich text tokens, show product details as a block of information with its original formatting in your generated document. Product details are stored in a rich text field of a Salesforce object.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Dynamic Rich Text for Server-Side Document Generation

Use rich text tokens in a Microsoft Word document template to insert rich text content in the generated DOCX and PDFfiles. With dynamic rich text tokens, show product details as a block of information with its original formatting in your generated document. Product details are stored in a rich text field of a Salesforce object.

The rich text token must start with RTB\_. The token format is **{{RTB\_<richtexttokenname>}}**, for example, {{RTB\_HeaderRichText}}. Place rich text tokens anywhere in a document template, such as in a paragraph, table, text box, header, or footer. Rich text tokens must be placed on a new line. In the Text Area (Rich) field, you can undo, redo, bold, italicize, underline, strike-out, modify alignment, add a numbered or non-numbered list, indent, outdent, and add hyperlinks.

The rich text field supports right-to-left languages and custom fonts. Rich text can pass through the rich text tokens by using Omnistudio Data Mapper Transform, Custom Class, and Omniscripts.

The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make. ![An example of a Word document with a list of products, their names, and their images.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/resources-product/images/doc_gen/doc_gen_serverside_dynamicrichtext_1.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note

Rich Text Token Mapping

If the same rich text token is used more than once in a document template and the rich text field has a numbered list, then the numbering of the second instance of the numbered list doesn't start at 1. Instead, it appears as a continued numbered list in the generated document as shown in the image. ![Numbering issue when the same rich text token is used more than once.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/resources-product/images/doc_gen/clm238_richtext_recommendation.png)

Attention Salesforce recommends one-to-one mapping, that is, map a rich text token in the document template to a single rich text field in the object.

#### See Also

- [Create Custom Rich Text Fields for Your Object in Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_custom_rich_text_fields_in_your_object.htm&type=5&language=en_US)
- [Add Content in a Rich Text Field in Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_add_content_in_the_rich_text_field.htm&type=5&language=en_US)
- [Map Rich Text Tokens in Omnistudio Data Mapper for Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_map_rich_text_tokens_in_the_dataraptors.htm&type=5&language=en_US)