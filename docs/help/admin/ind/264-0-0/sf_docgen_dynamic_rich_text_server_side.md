---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dc11e2dc739b423eefc0e789d1eb43cf9dc8d017a08e6149c3df3463cc8fd2d
title: Dynamic Rich Text for Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_dynamic_rich_text_server_side.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_dynamic_rich_text_server_side.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d509ed096e67a56fc089cd8df71a900a4764b77583464a8163097ea6385fb0bb
description: Use rich text tokens in a Microsoft Word document template to insert rich text content in the generated DOCX and PDFfiles. With dynamic rich text tokens, show product details as a block of information with its original formatting in your generated document. Product details are stored in a rich text field of a Salesforce object.
products:
  - Salesforce Document Generation
release: "264"
---
# Dynamic Rich Text for Server-Side Document Generation

Use rich text tokens in a Microsoft Word document template to insert rich text content in the generated DOCX and PDFfiles. With dynamic rich text tokens, show product details as a block of information with its original formatting in your generated document. Product details are stored in a rich text field of a Salesforce object.

The rich text token must start with RTB\_. The token format is **{{RTB\_<richtexttokenname>}}**, for example, {{RTB\_HeaderRichText}}. Place rich text tokens anywhere in a document template, such as in a paragraph, table, text box, header, or footer. Rich text tokens must be placed on a new line. In the Text Area (Rich) field, you can undo, redo, bold, italicize, underline, strike-out, modify alignment, add a numbered or non-numbered list, indent, outdent, and add hyperlinks.

The rich text field supports right-to-left languages and custom fonts. Rich text can pass through the rich text tokens by using Omnistudio Data Mapper Transform, Custom Class, and Omniscripts.

The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make. ![An example of a Word document with a list of products, their names, and their images.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/doc_gen_serverside_dynamicrichtext_1.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/images/icon_note.png)

Note

Rich Text Token Mapping

If the same rich text token is used more than once in a document template and the rich text field has a numbered list, then the numbering of the second instance of the numbered list doesn't start at 1. Instead, it appears as a continued numbered list in the generated document as shown in the image. ![Numbering issue when the same rich text token is used more than once.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/clm238_richtext_recommendation.png)

Attention Salesforce recommends one-to-one mapping, that is, map a rich text token in the document template to a single rich text field in the object.

- **[Insert and Map Rich Text Content in Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_rich_text_content_sixteen.htm&release=264.0.0&type=5)**  
    Create and map custom rich text fields using Omnistudio Data Mapper to render formatted content in generated DOCX and PDF documents. Use RTB\_ tokens in Word templates to insert rich text such as styled text, lists, and hyperlinks.
- **[Create Custom Rich Text Fields for Your Object in Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_create_custom_rich_text_fields_in_your_object.htm&release=264.0.0&type=5)**  
    You can create a custom rich text field for any object. Map the rich text field in your object using Omnistudio Data Mappers to render the rich text content in the generated document.
- **[Add Content in a Rich Text Field in Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_add_content_in_the_rich_text_field.htm&release=264.0.0&type=5)**  
    After you create a custom rich text field in an object, add and format the content. You can undo, redo, bold, italicize, underline, strike-out, add a hyperlink, modify alignment, add a numbered or non-numbered list, indent, and outdent.
- **[Map Rich Text Tokens in Omnistudio Data Mapper for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_map_rich_text_tokens_in_the_dataraptors.htm&release=264.0.0&type=5)**  
    Use rich text tokens in Microsoft Word document templates, to insert rich text content in the generated DOCXand PDF files. The rich text token format is {{RTB\_<richtexttokenname>}}, for example, {{RTB\_Header}}.