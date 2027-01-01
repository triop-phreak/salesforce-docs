---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d2b232e19d5ae370b7247756234daf9f300c1b95c48391e58cd547005ff74d4
title: Using Dynamic Hyperlinks, Rich Text, Images in Client-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_client-side_document_generation_supports_dynamic_hyp_rt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_client-side_document_generation_supports_dynamic_hyp_rt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 249c49fea98c2930586eb59c6d44dd4c946c0afbfe739b404391d53e838005c4
description: Use hyperlinks, rich text, and image tokens in document templates to insert dynamic URLs, rich texts and images in client-side generated DOCX and PDF files.
products:
  - Omnistudio Document Generation
release: "264"
---
# Using Dynamic Hyperlinks, Rich Text, Images in Client-Side Document Generation

Use hyperlinks, rich text, and image tokens in document templates to insert dynamic URLs, rich texts and images in client-side generated DOCX and PDF files.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note Using dynamic hyperlinks, rich text, and images have some limitations. For more information, see [Limitations in Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_limitations_with_document_generation_two.htm&release=264.0.0&type=5 "Review the limitations found in Omnistudio Document Generation. General limitations, hourly and daily org limits, dynamic image limits, and more are included here.").

To set up dynamic hyperlinks, rich text, and images, follow these instructions:

- **[Dynamic Hyperlinks for Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_dynamic_hyperlinks_for_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using hyperlink tokens in Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic URLs in generated .docx and .pdf files. For example, with dynamic hyperlink tokens, you can insert a hyperlink for every product ordered that directs you to the product specification web page.
- **[Dynamic Rich Text for Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_dynamic_rich_text_for_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using rich text tokens in a Microsoft Word document template, you can insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The product details are stored in a rich text field of a Salesforce object.
- **[Dynamic Images for Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_dynamic_images_for_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using image tokens in a Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic images in generated .docx and .pdf files. With dynamic image tokens you can insert images such as product images, barcodes, pie charts in your document.
- **[Sample Custom Class for Hyperlinks and Rich Text](https://help.salesforce.com/s/articleView?id=ind.doc_gen_sample_custom_class_for_hyperlinks_and_rich_text.htm&release=264.0.0&type=5)**  
    Using the getTokenData method in a custom class, you can pull the hyperlink and rich text data. You must include these elements when you create a custom class to use in a Microsoft Word or Microsoft PowerPoint document template.