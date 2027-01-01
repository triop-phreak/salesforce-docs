---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e75032f03ed4bda6170a93a3146de78aaeaf070ab6b7e4ea6e413dfd576a4361
title: Using Dynamic Hyperlinks, Rich Text, Images in Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_server-side_document_generation_supports_dynamic_hyp_rt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_server-side_document_generation_supports_dynamic_hyp_rt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 054c5eaaa811a25a1b8775c066c768633e6f3ea86ca2d8f52f33c184a32eb114
description: Use hyperlinks, rich text, and image tokens in document templates to insert dynamic URLs, rich texts and images in server-side generated DOCX and PDF files.
products:
  - Omnistudio Document Generation
release: "264"
---
# Using Dynamic Hyperlinks, Rich Text, Images in Server-Side Document Generation

Use hyperlinks, rich text, and image tokens in document templates to insert dynamic URLs, rich texts and images in server-side generated DOCX and PDF files.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note Using dynamic hyperlinks, rich text, and images have some limitations. For more information, see [Limitations in Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_limitations_with_document_generation_two.htm&release=264.0.0&type=5 "Review the limitations found in Omnistudio Document Generation. General limitations, hourly and daily org limits, dynamic image limits, and more are included here.").

To set up dynamic hyperlinks, rich text, and images, follow these instructions:

- **[Dynamic Hyperlinks for Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_dynamic_hyperlinks_for_server-side_document_generation.htm&release=264.0.0&type=5)**  
    Use hyperlink tokens in Microsoft Word or Microsoft PowerPoint document templates to insert dynamic URLs in generated DOCX and PDF files. For example, with dynamic hyperlink tokens, you can insert a hyperlink for every product ordered that directs you to the product specification web page.
- **[Dynamic Rich Text for Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_dynamic_rich_text_for_server-side_document_generation.htm&release=264.0.0&type=5)**  
    Use rich text tokens in a Microsoft Word document template to insert rich text content in the generated DOCX and PDFfiles. With dynamic rich text tokens, show product details as a block of information with its original formatting in your generated document. Product details are stored in a rich text field of a Salesforce object.
- **[Support Rich Text, Images, and Hyperlinks for Server-Side Document Generation for Objects](https://help.salesforce.com/s/articleView?id=ind.doc_gen_why_cant_i_generate_server-side_documents_with_dynamic_rich_text_and_hyperlinks.htm&release=264.0.0&type=5)**  
    The Doc Generation API Version Type defines the API version to use for document generation. To support rich text, images, and hyperlink tokens for document generation process records and sObjects, set the Doc Generation API Version Type setting from Basic to Advanced.

#### See Also

- [Dynamic Images in Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_serverside_dynamic_images_one.htm&type=5&language=en_US)