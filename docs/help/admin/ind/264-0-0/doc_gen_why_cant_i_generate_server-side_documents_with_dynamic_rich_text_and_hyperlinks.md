---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d51a76c95da6dbc76d0729e949e6010719f7985502fe9ee9a20741cc2d65c344
title: Support Rich Text, Images, and Hyperlinks for Server-Side Document Generation for Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_why_cant_i_generate_server-side_documents_with_dynamic_rich_text_and_hyperlinks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_why_cant_i_generate_server-side_documents_with_dynamic_rich_text_and_hyperlinks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cd5397f11f55bd39e3f58d059d49bedd850f025b3123b5b33eea45a8d277a78
description: The Doc Generation API Version Type defines the API version to use for document generation. To support rich text, images, and hyperlink tokens for document generation process records and sObjects, set the Doc Generation API Version Type setting from Basic to Advanced.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Support Rich Text, Images, and Hyperlinks for Server-Side Document Generation for Objects

The Doc Generation API Version Type defines the API version to use for document generation. To support rich text, images, and hyperlink tokens for document generation process records and sObjects, set the Doc Generation API Version Type setting from Basic to Advanced.

When using sample Omniscripts, Integration Procedures, or custom classes for server-side document generation, the default setting for the Doc Generation API Version Type is set to Advanced. This configuration enables server-side document generation to handle hyperlinks, images, and rich texts in Salesforce Contracts and Document Generation.

1. Open the Document Generation Process record.
    
    If you don’t see the Document Generation Process page, enable the Document Generation Processes under Tab Settings for your profile.
2. Click edit next to **Doc Generation API Version Type**.
    
    If you don’t see this field, from the Object Manager add the Doc Generation API Version Type field to the page layout.
3. Select **Advanced**.
4. Save your changes.