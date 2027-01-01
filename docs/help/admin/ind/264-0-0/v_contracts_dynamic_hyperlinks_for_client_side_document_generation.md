---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 756e11995daea84a5a40f0aa98b4eea5eab8076d43a44d2a63d65b4404dca1f4
title: Dynamic Hyperlinks for Client-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_dynamic_hyperlinks_for_client_side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_dynamic_hyperlinks_for_client_side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 420f92254ec7c4214d287d1603f8d21cb3758455cee98c68a28962ca5cda63e2
description: Using hyperlink tokens in Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic URLs in generated .docx and .pdf files. For example, with dynamic hyperlink tokens, you can insert a hyperlink for every product ordered that directs you to the product specification web page.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Dynamic Hyperlinks for Client-Side Document Generation

Using hyperlink tokens in Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic URLs in generated .docx and .pdf files. For example, with dynamic hyperlink tokens, you can insert a hyperlink for every product ordered that directs you to the product specification web page.

The hyperlink token must start with HYP\_. The token format is {{HYP\_<hyperlinktokenname>}}, for example, {{HYP\_Salesforce Website}}. Place hyperlink tokens anywhere within a document template, such as in paragraphs, tables, and text boxes. Use a token in a header or footer or within a repeating content section to pass an array of hyperlinks. A text for the URL can be defined in the Omnistudio Data Mapper, for example, [Salesforce](https://www.salesforce.com). If a text isn’t provided for the hyperlink, the URL appears blue and underlined in the generated document, for example, [https://www.salesforce.com](https://www.salesforce.com).

The hyperlink tokens support right-to-left languages. The font and the style of the hyperlink token in the document overrides the default hyperlink font and style in the generated document. Hyperlink tokens support URL formats such as https and http. Hyperlinks can pass through the rich text tokens using Data Mapper Transform, Custom Class, and Omniscripts.

Dynamic hyperlinks have several use cases:

- In a generated B2B insurance policy, a hyperlink that takes you to the corporate web page of the company.
- In a generated quote, a hyperlink for every product ordered that directs you to the product specification web page. Hyperlinks for products are stored in Salesforce.

The image shows an example of a Word document with a list of products, their names, and their images. For each product, a dynamic hyperlink is inserted that takes you to the product web page.

![The image shows an example of a Word document with a list of products, their names, and their images. For each product, a dynamic hyperlink is inserted that takes you to the product web page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm238_dynamichyperlinks.png)

## See Also

[Known Limitations in Dynamic Rich Texts, Hyperlinks, and Images](https://help.salesforce.com/s/articleView?id=ind.v_contracts_known_limitations_in_dynamic_rich_texts__hyperlinks__and_images.htm&release=264.0.0&type=5 "Here are some current limitations of Dynamic Rich Text, Hyperlinks, and Images during client-side document generation.")

[Sample Custom Class for Hyperlinks and Rich Text](https://help.salesforce.com/s/articleView?id=ind.v_contracts_sample_custom_class_for_hyperlinks_and_rich_text.htm&release=264.0.0&type=5 "Using the getTokenData method in a custom class, you can pull the hyperlink and rich text data. You must include these elements when you create a custom class to use in a Microsoft Word or Microsoft PowerPoint document template.")

- **[Create Custom Hyperlink Fields in your Object](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_custom_hyperlink_fields_in_your_object.htm&release=264.0.0&type=5)**  
    You can create a custom text field in any object (standard or custom). You must map the text field in your object using Omnistudio Data Mappers to render the hyperlinks in the generated document.
- **[Add Hyperlink in Text Field](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_hyperlink_in_text_field.htm&release=264.0.0&type=5)**  
    After you’ve created a custom text field in your desired object, you must add the hyperlink to the custom text field. Using Omnistudio Data Mapper you can render the hyperlink in the generated document.
- **[Map Hyperlink Tokens in the Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_hyperlink_tokens_in_the_dataraptors.htm&release=264.0.0&type=5)**  
    Using hyperlink tokens in the Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic URLs in the generated .docx and .pdf files.