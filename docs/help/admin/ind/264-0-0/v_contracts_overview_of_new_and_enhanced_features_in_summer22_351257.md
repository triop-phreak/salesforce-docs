---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9cc5812b8b26ba025c1a329152c09adf0defd61b57ca0692060201f050dd668
title: Overview of New and Enhanced Features in Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_overview_of_new_and_enhanced_features_in_summer22_351257.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_overview_of_new_and_enhanced_features_in_summer22_351257.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d64db4bff8c913309a8ab41e1b5dd4365aa414b146a9e57e319fa337a4a1661
description: This section provides a summary of new features and enhancements in the Summer '22 release of Document Generation. It includes using image, hyperlink, and rich text tokens in a document template, to insert dynamic images, hyperlinks, and rich text in generated .docx and .pdf files. Customer Community Plus, Customer Community, and Partner Community users can now generate documents using client-side and server-side Omniscripts.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Overview of New and Enhanced Features in Summer '22

This section provides a summary of new features and enhancements in the Summer '22 release of Document Generation. It includes using image, hyperlink, and rich text tokens in a document template, to insert dynamic images, hyperlinks, and rich text in generated .docx and .pdf files. Customer Community Plus, Customer Community, and Partner Community users can now generate documents using client-side and server-side Omniscripts.

- **[Process Dynamic Images During Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_process_dynamic_images_during_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using image tokens in a Microsoft Word or Microsoft PowerPoint document templates, you can now insert dynamic images in generated .docx and .pdf files. With dynamic image tokens you can insert images such as product images, barcodes, pie charts in your document. An image token format is {{IMG\_<imagetokenname>}}, for example, `{{IMG_header}}`.
- **[Process Dynamic Rich Text During Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_process_dynamic_rich_text_during_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using rich text tokens in a Microsoft Word document template, you can now insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The rich text token format is {{RTB\_<richtexttokenname>}}, for example, `{{RTB_Header}}`.
- **[Process Dynamic Hyperlinks During Client-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_process_dynamic_hyperlinks_during_client_side_document_generation.htm&release=264.0.0&type=5)**  
    Using hyperlink tokens in a Microsoft Word or Microsoft PowerPoint document templates, you can now insert dynamic URLs in generated .docx and .pdf files. For example, with dynamic hyperlink tokens, you can insert a hyperlink for every product ordered that directs you to the product specification web page. The hyperlink token format is {{HYP\_<hyperlinktokenname>}}, for example, `{{HYP_Salesforce Website}}`.
- **[External User Support for Salesforce Industries Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_external_user_support_for_salesforce_industries_server_side_document_generation.htm&release=264.0.0&type=5)**  
    Customer Community Plus, Customer Community, and Partner Community users can now generate documents using the singleDocxServersideLwc server-side Omniscript.