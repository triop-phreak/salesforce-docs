---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d42eb7bdeb5c46b9f937b74c2082fadf0eaf8445102477080326010bd63c1a1f
title: Omnistudio Document Generation Winter '24 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_omnistudio_document_generation_winter_24_release_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_omnistudio_document_generation_winter_24_release_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a014412b76fd8adebbe2f08e6d00db1b5d4f7f8be4aad642a4ce5a136acbf681
description: Use the document generation batch process to group a large number of document generation requests and associate them with a document generation batch request. The server-side document generation now supports rich text and hyperlink tokens in Microsoft Word document templates.
products:
  - Omnistudio Document Generation
release: "264"
---
# Omnistudio Document Generation Winter '24 Release Notes

Use the document generation batch process to group a large number of document generation requests and associate them with a document generation batch request. The server-side document generation now supports rich text and hyperlink tokens in Microsoft Word document templates.

- **[Efficiently Generate Documents in Batches with Server-Side Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_efficiently_generate_docs_in_batches_with_serverside_omnistudio_doc_gen.htm&release=264.0.0&type=5)**  
    You can now group a large number of document generation requests and associate them with a document generation batch request by using the batch document generation ID. The batch document generation process provides a range of details to review, such as the request status of the batch document generation, and the total number of batch requests. The process also shows other batch details such as the total number of successful, failed, and in-progress requests and the completion date of the batch process. The batch process sends email and in-app notifications when it completes a document generation batch request.
- **[Improve the Readability and Formatting of Documents with Dynamic Rich Texts and Hyperlinks](https://help.salesforce.com/s/articleView?id=ind.doc_gen_render_dynamic_rich_texts_hyperlinks_with_serverside_os_doc_gen.htm&release=264.0.0&type=5)**  
    Contract authors can render dynamic rich text and links in Microsoft Word document templates by using server-side Omnistudio document generation. The tokens render rich text content and URLs in the generated DOCX and PDF files. Use the dynamic rich text tokens to show product details as a block of information in its original formatting in your generated document. Use the dynamic link tokens to insert a link for each ordered product that directs you to the product specification web page.