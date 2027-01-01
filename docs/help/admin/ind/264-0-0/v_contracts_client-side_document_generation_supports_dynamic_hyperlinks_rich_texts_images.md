---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51f2af5a88ff8351af35f93b195f1fb39c310f9c44a4874d384059a308b572b7
title: Client-Side Document Generation Supports Dynamic Hyperlinks, Rich Texts, Images
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_client-side_document_generation_supports_dynamic_hyperlinks_rich_texts_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_client-side_document_generation_supports_dynamic_hyperlinks_rich_texts_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd41d5ab04cfb5c9fd37c3089f50dec00c2ac08bd63225161cb6a5a675425edf
description: Use hyperlinks, rich text, and image tokens in document templates to insert dynamic URLs, rich texts and images in the generated DOCX and PDF files.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Client-Side Document Generation Supports Dynamic Hyperlinks, Rich Texts, Images

Use hyperlinks, rich text, and image tokens in document templates to insert dynamic URLs, rich texts and images in the generated DOCX and PDF files.

- **[Dynamic Hyperlinks for Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_dynamic_hyperlinks_for_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using hyperlink tokens in Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic URLs in generated .docx and .pdf files. For example, with dynamic hyperlink tokens, you can insert a hyperlink for every product ordered that directs you to the product specification web page.
- **[Dynamic Rich Text for Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_dynamic_rich_text_for_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using rich text tokens in a Microsoft Word document template, you can insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The product details are stored in a rich text field of a Salesforce object.
- **[Dynamic Images for Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_dynamic_images_for_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using image tokens in a Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic images in generated .docx and .pdf files. With dynamic image tokens you can insert images such as product images, barcodes, pie charts in your document.
- **[Known Limitations in Dynamic Rich Texts, Hyperlinks, and Images](https://help.salesforce.com/s/articleView?id=ind.v_contracts_known_limitations_in_dynamic_rich_texts__hyperlinks__and_images.htm&release=264.0.0&type=5)**  
    Here are some current limitations of Dynamic Rich Text, Hyperlinks, and Images during client-side document generation.
- **[Sample Custom Class for Hyperlinks and Rich Text](https://help.salesforce.com/s/articleView?id=ind.v_contracts_sample_custom_class_for_hyperlinks_and_rich_text.htm&release=264.0.0&type=5)**  
    Using the getTokenData method in a custom class, you can pull the hyperlink and rich text data. You must include these elements when you create a custom class to use in a Microsoft Word or Microsoft PowerPoint document template.