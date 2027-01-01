---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca35234dd194e51abb03fdb6d4135e70bfeee3dccfc7a2f3e98e873b48a7f0e7
title: Create the Omnistudio Data Mapper Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/x_media_asm_create_the_dataraptor_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.x_media_asm_create_the_dataraptor_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21cb4e24750c7435dfa52ea918b24dcf0bba8353b93e7b6817b86a21e34cfb86
description: migrate OrchestrationItemDefinition components, create the Vlocity Data Bundles for the Google Ad Manager orchestration items to work.
products:
  - Media
release: "264"
---
# Create the Omnistudio Data Mapper Bundle

migrate OrchestrationItemDefinition components, create the Vlocity Data Bundles for the Google Ad Manager orchestration items to work.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To create a Vlocity Data Mapper bundle:

1. From the App Launcher, find and select Vlocity Data Mapper Bundles.
2. Create a new bundle for each of the following.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Use the bundle name in each of the mandatory fields and save your changes.
    
    1. GAMUpdateLineItemJsonToXmlRequest
    2. GAMUpdateLineItemJsonToJsonRequest
    3. GAMResumeOrderRequest
    4. GAMPauseOrderRequest
    5. GAMCreateOrderResponse
    6. GAMCreateOrderRequest
    7. GAMCreateLineItemResponse
    8. GAMCreateLineItemJsonToXmlRequest
    9. GAMCreateLineItemJsonToJsonRequest
    10. GAMApproveOrderRequest
    11. GAMApproveOrderRequest