---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7bda879b1ea6fb757c287d56824860b8a6eda26fbfb9507ba542fa4a39eecf6
title: Document Generation For Vlocity Insurance Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_document_generation_for_vlocity_insurance_summer22__1271.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_document_generation_for_vlocity_insurance_summer22__1271.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b4ebeb30431a3750fc5e4a71c15d15b0c9066321b40c44f65ac066308ede04e
description: Salesforce Industries Document Generation enables businesses to create and maintain accurate documents associated with standard objects such as contracts, opportunities, orders, quotes, and custom objects. This section describes the key features and enhancements for Document Generation for Vlocity Insurance and Vlocity Health in this release.
products:
  - Insurance
release: "264"
---
# Document Generation For Vlocity Insurance Summer '22

Salesforce Industries Document Generation enables businesses to create and maintain accurate documents associated with standard objects such as contracts, opportunities, orders, quotes, and custom objects. This section describes the key features and enhancements for Document Generation for Vlocity Insurance and Vlocity Health in this release.

- **[External User Support for Salesforce Industries Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.insurance_external_user_support_for_salesforce_industries_server_side_document_generation.htm&release=264.0.0&type=5)**  
    Customer Community Plus, Customer Community, and Partner Community users can now generate documents using the singleDocxServersideLwc server-side OmniScript.
- **[Process Dynamic Hyperlinks During Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.insurance_process_dynamic_hyperlinks_during_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using hyperlink tokens in a Microsoft Word or Microsoft PowerPoint document templates, you can now insert dynamic URLs in generated .docx and .pdf files. For example, with dynamic hyperlink tokens, you can insert a hyperlink for every product ordered that directs you to the product specification web page. The hyperlink token format is {{HYP\_<hyperlinktokenname>}}, for example, `{{HYP_Salesforce Website}}`.
- **[Process Dynamic Images During Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.insurance_process_dynamic_images_during_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using image tokens in a Microsoft Word or Microsoft PowerPoint document templates, you can now insert dynamic images in generated .docx and .pdf files. With dynamic image tokens you can insert images such as product images, barcodes, pie charts in your document. An image token format is {{IMG\_<imagetokenname>}}, for example, `{{IMG_header}}`.
- **[Process Dynamic Rich Text During Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.insurance_process_dynamic_rich_text_during_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using rich text tokens in a Microsoft Word document template, you can now insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The rich text token format is {{RTB\_<richtexttokenname>}}, for example, `{{RTB_Header}}`.