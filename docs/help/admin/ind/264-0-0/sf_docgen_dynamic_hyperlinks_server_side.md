---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb2bd2233a7bbff473cae66c9a757428212b9e63a9122ebbfd1d280bca3e0760
title: Dynamic Hyperlinks for Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_dynamic_hyperlinks_server_side.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_dynamic_hyperlinks_server_side.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0855f24c2696f687e1264c4a1e9f1db499e8da2426349baec745dbf1fb4012e7
description: Use hyperlink tokens in Microsoft Word or Microsoft PowerPoint document templates to insert dynamic URLs in generated DOCX and PDF files. For example, with dynamic hyperlink tokens, you can insert a hyperlink for every product ordered that directs you to the product specification web page.
products:
  - Salesforce Document Generation
release: "264"
---
# Dynamic Hyperlinks for Server-Side Document Generation

Use hyperlink tokens in Microsoft Word or Microsoft PowerPoint document templates to insert dynamic URLs in generated DOCX and PDF files. For example, with dynamic hyperlink tokens, you can insert a hyperlink for every product ordered that directs you to the product specification web page.

The link token must start with HYP\_. The token format is {{HYP\_<hyperlinktokenname>}}, for example, {{HYP\_Salesforce Website}}. Place hyperlink tokens anywhere within a document template, such as in paragraphs, tables, and text boxes. Use a token in a header or a footer or within a repeating content section to pass an array of hyperlinks. You can define a text for the URL in the Omnistudio Data Mapper, for example, Salesforce. If a text isn't provided for the hyperlink, the URL appears in blue and underlined in the generated document, for example, https://www.salesforce.com.

The hyperlink tokens support right-to-left languages. The font and the style of the hyperlink token in the document overrides the default hyperlink font and style in the generated document. Hyperlink tokens support URL formats such as https and http. Hyperlinks can pass through the rich text tokens by using Data Mapper Transform, Custom Class, and Omniscripts.

Dynamic hyperlinks have several use cases:

- In a generated B2B insurance policy, a hyperlink that takes you to the corporate web page of the company.
- In a generated quote, a hyperlink for every product ordered that directs you to the product specification web page. Hyperlinks for products are stored in Salesforce.

The image shows an example of a Word document with a list of products, their names, and their images. For each product, a dynamic hyperlink is inserted that takes you to the product web page.

![An example of a Word document with a list of products, their names, and their images. For each product, a dynamic hyperlink is inserted that takes you to the product web page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/resources-product/images/doc_gen/doc_gen_serverside_dynamichyperlinks_1.png)

- **[Insert and Map Dynamic Hyperlinks in Document Templates](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_map_dynamic_hyperlinks_fifteen.htm&release=264.0.0&type=5)**  
    Configure custom hyperlink fields and map them using Omnistudio Data Mapper to render dynamic URLs in generated DOCX and PDF documents. Use HYP\_ tokens in Word or PowerPoint templates to insert these hyperlinks.
- **[Create Custom Hyperlink Fields for Your Object in Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_create_custom_hyperlink_fields_in_your_object.htm&release=264.0.0&type=5)**  
    Create a custom text field for any object. Map the text field in your object by using Omnistudio Data Mappers to render the hyperlinks in the generated document.
- **[Add Hyperlink in Text Field for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_add_hyperlink_in_text_field.htm&release=264.0.0&type=5)**  
    After you create a custom text field in an object, you must add the hyperlink to the custom text field. Use Omnistudio Data Mapper to render the hyperlink in the generated document.
- **[Map Hyperlink Tokens in Omnistudio Data Mapper for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_doc_gen_map_hyperlink_tokens_in_the_dataraptors.htm&release=264.0.0&type=5)**  
    Use hyperlink tokens in Microsoft Word or Microsoft PowerPoint document templates to insert dynamic URLs in the generated DOCX and PDF files. The hyperlink token must start with HYP\_. The token format is {{HYP\_<hyperlinktokenname>}}, for example, {{HYP\_Salesforce Website}}.