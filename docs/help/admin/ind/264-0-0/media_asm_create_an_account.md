---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09b967d0bedd72e03aced040c9ead6502adb3829f995115aeab9b5c85fe9eafa
title: Create Accounts for Media Ad Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_an_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32d3cb99f1e97c7b6200d5f15b99a128c07402285d3304494c87f0ff2ad237a1
description: "There are three account types that you can create in Advertising Sales Management: Advertiser, Agency, and Brand."
products:
  - Media
release: "264"
---
# Create Accounts for Media Ad Sales

There are three account types that you can create in Advertising Sales Management: Advertiser, Agency, and Brand.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

- Advertiser: Buys advertising deals directly from a publisher or through an agency.
- Agency: Buys advertising deals on behalf of an advertiser.
- Brand: Used by the advertiser to identify itself in the market.

## Create an Advertiser Account

An Advertiser account in Advertising Sales Management enables you to buy and sell ad space either directly from a publisher or through an agency.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the Service Home, navigate to **Accounts** and click **New**.
2. In the New Account dialog box, select **Advertiser** and then click **Next**.
3. In the New Account: Advertiser dialog box, enter the account and address information, and then click **Save**.

The Advertiser account is created and the Account page opens. From here, you can view account details, a relationship graph of associated accounts, and opportunities created for the account.

## Create an Agency Account

An Agency account in Advertising Sales Management enables you to buy advertising deals for an advertiser. After you've created your account, you can associate it with other Advertiser and Brand accounts.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the Service Home, navigate to **Accounts** and click **New**.
    
    Alternatively, navigate to the advertiser's Account page and click **Create Agency**.
2. In the New Account dialog box, select **Agency** and then click **Next**.
3. In the New Account: Agency dialog box, enter the account and address information, and then click **Save**.

The Agency account is created and the Account page opens. From here, you can view the details about the account, a relationship graph of associated accounts, and opportunities created for the account.

You can edit the account details at any time by clicking **Edit**.

## Create a Brand Account

After you've created your Advertiser account in Advertising Sales Management, you can create a Brand account for each of the advertiser's brands and associate them to the advertiser's account.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the advertiser's Account page, expand the Quick Action menu, and select **Create Brand**, to begin creating a brand account that is automatically associated with the advertiser's account.
    
    Alternatively, to create a standalone Brand account, navigate to the **Accounts** tab and click **New**.
2. In the Create Brand dialog box, enter the required information, and then click **Save**.

The Brand account is created. To view a newly associated brand from the advertiser's Account page, click **Brands**. The new brand is visible in the Relationship Graph and shows an association to the Advertiser account. If your newly created brand isn't visible in the Relationship Graph, refresh your browser and check again.