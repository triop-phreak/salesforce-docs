---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95c25b5bc82d0b7bd54777399792b6c479e72fb2b5037f2c8483e3e7bd5c50fd
title: Enable Server-Side Document Generation Setting for the Salesforce Industries Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_enable_server_side_document_generation_setting_for_the_salesforce_industriespackage_380019.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_enable_server_side_document_generation_setting_for_the_salesforce_industriespackage_380019.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 567f12a53790838084fcb1c6b42900d2e9c33f285a55ba357363b2d6cab7d08e
description: Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Enable Server-Side Document Generation Setting for the Salesforce Industries Package

Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

System administrators can now enable the server-side document generation feature for new customers who have Document Generation licenses auto-provisioned as a result of buying new Vlocity SKUs, and have installed Salesforce Industries Spring '22 release package.

Existing customers who are on Winter '22 or earlier releases and existing customers who upgraded to Spring '22 or later releases must contact Salesforce Support to request access to server-side document generation feature. For more information, see [Request Access to Server-Side Document Generation](https://help.salesforce.com/apex/htviewsolution?urlname=request-access-to-server-side-document-generation&language=en_us) knowledge article.

To enable Server-Side document generation, configure the document generation setting:

1. From Setup, click **Custom Code**, and then click **Custom Settings**.
2. Next to Contract Management Configuration Setup, click **Manage**.
3. Click **Edit**, and then type the **IsServerSideDocGenEnabled** setup value as true.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    If the IsServerSideDocGenEnabled setting isn't available, click **New** to add and then type the value as **true**.
4. Save your changes.