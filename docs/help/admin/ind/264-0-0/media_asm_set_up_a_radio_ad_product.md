---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9d7099d1486d09fd5bcaf5a0e7764d16cb5321abd286aa7d70e69ac2118ed9b
title: Set Up Radio Ad Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_set_up_a_radio_ad_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_a_radio_ad_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e364cdb7ff597d51f4a22f9cd7273516c276c7ef8d849c30e2b2f12cc13f61b
description: To sell radio ad placements through Advertising Sales Management, set up your radio ad product records.
products:
  - Media
release: "264"
---
# Set Up Radio Ad Products

To sell radio ad placements through Advertising Sales Management, set up your radio ad product records.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Follow these steps to create radio station entries and ad specification data.

## Create a Radio Station

In Advertising Sales Management, create an entry for each radio station, in whose programs radio ads are placed.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select **Media Channels**.
2. Click **New**.
3. Enter a name for the radio station you're creating.
4. From the Media Type list, select **Radio**.
5. Select **Is Active**, and then click **Save**.
    
    The Media Channel record must be active for you to use the radio station to create a media plan.

## Create an Ad Space Specification Record for Radio Ad Placements

You must create an ad space specification record for your radio ad placements in Advertising Sales Management as part of setting up your product. You can create an ad space specification record from either within an Ad Page Layout Type record or directly from the Service Home.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select **Ad Space Specifications**.
2. Click **New**.
3. Enter the name and type, and specify the required details for the new ad space specification.
4. Click **Save**.

## Create an Ad Space Creative Size Type Record for Radio Ad Placements

For each Ad Space Specification record, you must create an Ad Space Creative Size Type record in Advertising Sales Management. The Ad Space Specification record contains information about the Ad Creative Size Type and the associated Ad Space Specification.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select **Ad Creative Size Types**.
2. Click **New**.
3. Specify a name for the Ad Creative Size Type, and specify the required information for your radio ad placement.
4. From the Media Type list, select **Radio**, and click **Save**.