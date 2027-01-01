---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 758e33fbd288d6432d90dc6c5ed798024e03533186c748d10620e0eb7f1c0cb5
title: Set Up TV Ad Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_set_up_a_tv_ad_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_a_tv_ad_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7721d5919c86c77c5bfc4eb3e6e58ac26d54a2a779be744f7a34efcee318345f
description: To sell TV ad placements through Advertising Sales Management, set up your TV ad product records.
products:
  - Media
release: "264"
---
# Set Up TV Ad Products

To sell TV ad placements through Advertising Sales Management, set up your TV ad product records.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Follow these steps to define media channel and ad specification data for TV ad placements.

## Create a Media Channel Record

A media channel record for TV content in Advertising Sales Management contains information about the media type, pricing category, publisher, primary contact, and scheduled air start and end times for that particular media property.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the service Home, navigate to **Media Channels**.
2. Click **New**.
3. From the **Media Type** drop down list, select the type.
4. Enter the required information and click **Save**.

The media channel record is created and the associated Media Channel page opens. From here, you can create an associated Ad Space Specification. You can edit the media type, pricing category, scheduled air start and end times, publisher, and publication frequency from this page at any time.

## Create an Ad Space Specification Record

You must create an Ad Space Specification record for your TV content in Advertising Sales Management as part of setting up your product. You can create an Ad Space Specification record from either within a Media Channel page or directly from the Service Home.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the Service Home, navigate to the **Media Channel** for which you want to create an Ad Space Specification record, and click the **Related** tab.
    
    Alternatively, in the App Launcher, search for Ad Space Spec and click **Ad Space Specifications**.
2. Click **New**.
3. From the **Type** drop down list, select **Scheduled Program**.
4. Enter the required information and click **Save**.

The Ad Space Specification record is created and the Ad Space Specification page opens. From here, you can associate a Product and view related Ad Space Groups. You can edit the information on this page at any time.

## Associate a Product with an Ad Space Specification

To add your TV product to the catalog in Advertising Sales Management, you must first associate a product with an ad space specification.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the Service Home, navigate to **Ad Space Specifications**.
2. From the list, click the ad space specification record with which you want to associate a product.
3. Click **Associate Product**.
4. On the Associate Product page, use the **Product** dropdown list to select the product that you want to associate with an ad space specification.
5. Select the Object Type, and then click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    The Product Name and the Product Code are auto-filled based on the details specified when adding the product to the catalog. See [Create a Media Channel Record for Linear Content](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_a_tv_ad_product.htm&release=264.0.0&type=5 "To sell TV ad placements through Advertising Sales Management, set up your TV ad product records.").

The product is associated with the ad space specification, and the Product page loads. From here, you can set product attributes (such as rate type) and set up configuration rules. When you're done adding new attributes and configuration rules, click **Synchronize Catalog** to save your changes to the Advertising Sales Management catalog.