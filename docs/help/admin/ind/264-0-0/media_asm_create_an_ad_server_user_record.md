---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae7817f07a7485be79e48a806f2be7bef7f093fbb20e7e1ae61049aefab054be
title: Create an Ad Server User Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_an_ad_server_user_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_ad_server_user_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfb36571cbef7a9196ec5bf2d241b37fde3c365a117549c8a13aa7c8ff7c31bc
description: An Ad Server User record in Advertising Sales Management contains information about the user, ad server, and User Ad Server Identifier.
products:
  - Media
release: "264"
---
# Create an Ad Server User Record

An Ad Server User record in Advertising Sales Management contains information about the user, ad server, and User Ad Server Identifier.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

You must create a User Ad Server record for every unique user in Advertising Sales Management.

1. From the Service Home, navigate to **Ad Server Users**. You might need to expand the More drop-down list, depending on how many tabs you have open.
2. Click **New**.
3. Enter values for the following fields and click **Save**.
    
    - **Ad Server User Name**. Specify your ad server username.
    - **Ad Server User Identifier**. The publisher’s Contact and User ID sent during Order creation. For example, this value will be the same as the TraffickerId in Google Ad Manager.
    - **User Type**. Select the type of user to which the ad server should be mapped.
    - **User**. Select the user to which the ad server should be mapped.

The User Ad Server page opens. From here, you can generate the Ad Server User Identifier.