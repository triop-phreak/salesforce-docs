---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3abde12c0589104ff26412b8ae5cf40fd60d6e4c54c5365af89003bc4fde44df
title: Create an Ad Server Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_an_ad_server_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_ad_server_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a6bce4514a9df87f198206ed8ba63986cac0ce9e07b8768a8cb7f213e0d9ee2
description: An Ad Server Account record in Advertising Sales Management contains the advertiser, the ad server, and the account ad server identifier. This record captures the mapping of an account with an ad server.
products:
  - Media
release: "264"
---
# Create an Ad Server Account

An Ad Server Account record in Advertising Sales Management contains the advertiser, the ad server, and the account ad server identifier. This record captures the mapping of an account with an ad server.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

You must create an Account Ad Server record for every unique account in Advertising Sales Management.

1. From the Service Home, navigate to **Accounts** and click the account for which you want to add an Ad Server Account record.
2. Under **Related**, in the **Ad Server Accounts** section, click **New**.
3. Enter the values for the following fields, and click **Save**.
    
    - **Ad Server Account Name**. Enter a unique name for your ad server account.
    - **Ad Server**. Specify your ad server. For example, Google Ad Manager Server
    - **Advertiser**. Select the associated Advertiser account.
    - **Ad Server Advertiser Identifier**. (Optional) Specify the Ad Server Advertiser Identifier generated from your related Account record.

The Ad Server Account record is created. From the Ad Server Account page, you can generate the Ad Server Advertiser Identifier.