---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1dbd7968fe22433ff652f06d622bf3caff31a8c3ee29d4ead76423e74e90564
title: Improve the Readability and Formatting of Documents with Dynamic Rich Texts and Hyperlinks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_render_dynamic_rich_texts_hyperlinks_with_serverside_os_doc_gen.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_render_dynamic_rich_texts_hyperlinks_with_serverside_os_doc_gen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e98e18771fc8fc0ee2d818abfbd414586fb333b156f918e03b4a3d1587f92db
description: Contract authors can render dynamic rich text and links in Microsoft Word document templates by using server-side Omnistudio document generation. The tokens render rich text content and URLs in the generated DOCX and PDF files. Use the dynamic rich text tokens to show product details as a block of information in its original formatting in your generated document. Use the dynamic link tokens to insert a link for each ordered product that directs you to the product specification web page.
products:
  - Omnistudio Document Generation
release: "264"
---
# Improve the Readability and Formatting of Documents with Dynamic Rich Texts and Hyperlinks

Contract authors can render dynamic rich text and links in Microsoft Word document templates by using server-side Omnistudio document generation. The tokens render rich text content and URLs in the generated DOCX and PDF files. Use the dynamic rich text tokens to show product details as a block of information in its original formatting in your generated document. Use the dynamic link tokens to insert a link for each ordered product that directs you to the product specification web page.

_Where_: This change applies to Lightning Experience in Enterprise, Unlimited, Professional, and Developer editions.

_Who_: To design document templates, users need the DocGen Designer permission set. To generate documents, users need runtime permissions.

_Why_: The placement of rich text and hyperlink tokens can be anywhere within a document template, such as in paragraphs, tables, and text boxes. Use tokens in a header or footer or within a repeating content section to pass an array of hyperlinks and rich text.

In the text Area (Rich) field, you can format text by using different fonts, colors, ordered lists, unordered lists, and hyperlinks. Place the rich text tokens in a new line in the document template. The rich text token format is {{RTB\_<richtexttokenname>}}, for example, {{RTB\_Header}}.

A text for the URL can be defined in the Omnistudio Data Mapper Transform. If a text isn't provided for the hyperlink, the URL appears blue and underlined in the generated document. The font of the hyperlink token defines the hyperlink font in the generated document. You can use hyperlinks in a generated quote. The hyperlink token format is {{HYP\_<hyperlinktokenname>}}, for example, {{HYP\_Salesforce Website}}.

## See Also

[Dynamic Rich Text for Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_dynamic_rich_text_for_server-side_document_generation.htm&language=en_US&type=5)

[Dynamic Hyperlinks for Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_dynamic_hyperlinks_for_server-side_document_generation.htm&language=en_US&type=5)