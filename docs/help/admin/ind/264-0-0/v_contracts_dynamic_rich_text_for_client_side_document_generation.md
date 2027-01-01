---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3b13670d15561e3accca6413640accbcd242eca7519963cfcd19aa41b55cec6
title: Dynamic Rich Text for Client-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_dynamic_rich_text_for_client_side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_dynamic_rich_text_for_client_side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3bb9194747ea822677f8c2fe34cb7ae6bf4d3b4d03a9c9126714e32d361b4a2
description: Using rich text tokens in a Microsoft Word document template, you can insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The product details are stored in a rich text field of a Salesforce object.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Dynamic Rich Text for Client-Side Document Generation

Using rich text tokens in a Microsoft Word document template, you can insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The product details are stored in a rich text field of a Salesforce object.

The rich text token must start with RTB\_. The token format is **{{RTB\_<richtexttokenname>}}**, for example, {{RTB\_HeaderRichText}}. Place rich text tokens anywhere within a document template, such as in a paragraph, table, text box, header, or footer. Rich text tokens must be placed in a new line. In Text Area (Rich) field, you can undo, redo, bold, italicize, underline, strike-out, modify alignment, add a numbered or non-numbered list, indent, outdent, and hyperlinks.

The rich text field supports right-to-left languages, and custom fonts for client-side generation. Rich text can pass through the rich text tokens using Omnistudio Data Mapper Transform, Custom Class, and Omniscripts.

The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make.

![The image shows an example of a Word document with a list of products, their names, and their images. For each product, a rich-text list is inserted that describes the product details, such as model and make.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamicrichtext.png)

- **Document Generation Font Source** is a custom contract type setting. It specifies the source of the font used for rendering values during document generation. Enter Rich Text Editor Font or Document Font. Document Generation Font Source field is applicable only for Contract Lifecycle Management in Salesforce Industries.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note Using the App Launcher access Contract Types, click Default, and go to the Related tab. Open the Document Generate Font Source Setting, and enter Rich Text Editor Font or Document Font.
- **Document Generation Font Source** is an input parameter setting in the generations options page for LWC Omniscripts such as single-DocxLwc, multiDocxLwc, and singleDocxLwcGuestUser. It specifies the source of the font used for rendering values during document generation. Values include Rich Text Editor Font and Document Font. The default value is Rich Text Editor Font. This parameter is applicable for Omnistudio Foundation Document Generation and Contract Lifecycle Management in Salesforce Industries.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    If the document font is selected during document generation, the application overwrites the fonts used in the rich text field and takes the token font from the document template.

To insert rich text into a generated document:

Attention Salesforce recommends one-to-one mapping, that is, map a rich text token in the document template to a single rich text field in the object.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

Rich Text Token Mapping

If the same rich text token is used more than once in a document template and the rich text field has a numbered list. The numbering of the second instance of the numbered list doesn't start at 1. Instead, it shows as a continued numbered list in the generated document as shown in the image.

![This image shows the numbering of the second instance of the numbered list doesn't start at 1. Instead, it shows as a continued numbered list in the generated document because the same rich text token was used twice and the rich text field has a numbered list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_richtext_recommendation.png)

## See Also

[Known Limitations in Dynamic Rich Texts, Hyperlinks, and Images](https://help.salesforce.com/s/articleView?id=ind.v_contracts_known_limitations_in_dynamic_rich_texts__hyperlinks__and_images.htm&release=264.0.0&type=5 "Here are some current limitations of Dynamic Rich Text, Hyperlinks, and Images during client-side document generation.")

[Sample Custom Class for Hyperlinks and Rich Text](https://help.salesforce.com/s/articleView?id=ind.v_contracts_sample_custom_class_for_hyperlinks_and_rich_text.htm&release=264.0.0&type=5 "Using the getTokenData method in a custom class, you can pull the hyperlink and rich text data. You must include these elements when you create a custom class to use in a Microsoft Word or Microsoft PowerPoint document template.")

- **[Create Custom Rich Text Fields in your Object](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_custom_rich_text_fields_in_your_object.htm&release=264.0.0&type=5)**  
    You can create a custom rich text field in any object (standard or custom). You must map the rich text field in your object using Omnistudio Data Mappers to render the rich text content in the generated document.
- **[Add Content in the Rich Text Field](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_content_in_the_rich_text_field.htm&release=264.0.0&type=5)**  
    After you’ve created a custom rich text field in your desired object, you can add and format the content. You can undo, redo, bold, italicize, underline, strike-out, add a hyperlink, modify alignment, add a numbered or non-numbered list, indent, and outdent.
- **[Map Rich Text Tokens in the Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_rich_text_tokens_in_the_dataraptors.htm&release=264.0.0&type=5)**  
    Using rich text tokens in the Microsoft Word document templates, you can insert rich text content in the generated .docx and .pdf files. The rich text token format is {{RTB\_<richtexttokenname>}}, for example, {{RTB\_Header}}.