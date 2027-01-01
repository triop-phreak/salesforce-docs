---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b0f3ef63d279e52e2068fb065f61462121b0f00c69cb54ad3de4baafcb8db5d
title: Create Ad Server Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_ad_server_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_ad_server_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b431cb65cdb09fbda7dbb1f2a8dc28c5db0e60795e87a379110b1f080c40f2de
description: Create these records to support ad server integration with Advertising Sales Management.
products:
  - Media
release: "264"
---
# Create Ad Server Records

Create these records to support ad server integration with Advertising Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note If you haven't set up an ad server integration yet, see [Integrate with Advertising Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_asm_integrations.htm&release=264.0.0&type=5 "Learn how to integrate Advertising Sales Management with external ad servers such as Google Ad Manager, xG Linear, FreeWheel, or Triton Digital, and how to integrate with Salesforce services such as Salesforce Billing and Data 360.").

- **[Create an Ad Server Record](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_ad_server_record.htm&release=264.0.0&type=5)**  
    An Ad Server record in Advertising Sales Management includes the names of the ad server and application, network ID, allowed priority types, and named credential. Named credentials are a secure way to manage and authenticate external APIs or services.
- **[Create an Ad Server User Record](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_ad_server_user_record.htm&release=264.0.0&type=5)**  
    An Ad Server User record in Advertising Sales Management contains information about the user, ad server, and User Ad Server Identifier.
- **[Create an Ad Server Account](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_ad_server_account.htm&release=264.0.0&type=5)**  
    An Ad Server Account record in Advertising Sales Management contains the advertiser, the ad server, and the account ad server identifier. This record captures the mapping of an account with an ad server.
- **[Generate an Ad Server Advertiser ID](https://help.salesforce.com/s/articleView?id=ind.media_asm_generate_an_ad_server_advertiser_id.htm&release=264.0.0&type=5)**  
    When you create an account in Advertising Sales Management, you must generate an Adserver Advertiser ID to complete the orchestration process.