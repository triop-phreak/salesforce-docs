---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c6525173f227a6359f6de8d1e7dcb98f8a099624b2a56e05eb7847eaf487314
title: Support Rich Text and Hyperlinks for Server-Side Document Generation for Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_rich_text_hyperlinks_server_side.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_rich_text_hyperlinks_server_side.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66b66157dd8ab9482442b9e0d222400c35992ecdb508fc4311da26c197b5f4d4
description: The Doc Generation API Version Type defines the API version to use for document generation. To support rich text and hyperlink tokens for document generation process records and sObjects, set the Doc Generation API Version Type setting from Basic to Advanced.
products:
  - Salesforce Document Generation
release: "264"
---
# Support Rich Text and Hyperlinks for Server-Side Document Generation for Objects

The Doc Generation API Version Type defines the API version to use for document generation. To support rich text and hyperlink tokens for document generation process records and sObjects, set the Doc Generation API Version Type setting from Basic to Advanced.

When using sample Omniscripts, Integration Procedures, or custom classes for server-side document generation, the default setting for the Doc Generation API Version Type is set to Advanced. This configuration enables server-side document generation to handle hyperlinks, images, and rich texts in Salesforce Contracts and Document Generation.

1. Open the Document Generation Process record.
    
    If you don’t see the Document Generation Process page, enable the Document Generation Processes under Tab Settings for your profile.
2. Click edit next to **Doc Generation API Version Type**.
    
    If you don’t see this field, from the Object Manager add the Doc Generation API Version Type field to the page layout.
3. Select **Advanced**.
4. Save your changes.