---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6243a27f2c323f08527eee557e95b794d40ddb8ff85d006abe6f850d06ce5e5a
title: Create Print Media Placement Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_print_media_placement_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_print_media_placement_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 115955636df4337006bd910068491eec8e239bb40cbd258c912885397293cd8f
description: Create the required print media placement records for your print media ads.
products:
  - Media
release: "264"
---
# Create Print Media Placement Records

Create the required print media placement records for your print media ads.

## Create an Ad Space Specification Record for Print Media Placements

You must create an ad space specification record for your print media placements in Advertising Sales Management as part of setting up your product. You can create an ad space specification record from either within an Ad Page Layout Type record or directly from the Service Home.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select **Ad Space Specifications**.
2. Click **New**.
3. Enter the name and type, and specify the section, subsection, page, and position for the new ad space specification.
4. Click **Save**.

## Create an Ad Space Creative Size Type Record for Print Media Placements

For each Ad Space Specification record, you must create an Ad Space Creative Size Type record in Advertising Sales Management. The Ad Space Specification record contains information about the Ad Creative Size Type and the associated Ad Space Specification.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select **Ad Creative Size Types**.
2. Click **New**.
3. Specify a name for the Ad Creative Size Type, and define the height, width, and unit of measure of the print media placement.
4. From the Media Type list, select **Print**, and click **Save**.

## Create an Ad Page Layout Type Record for Print Media Placements

An Ad Page Layout Type record in Advertising Sales Management defines the layout of the print media and where the ad is placed within the page.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select **Ad Page Layout Types**.
2. Click **New**.
3. Specify a name for your page layout, and define the details for the columns and gutter.
4. Select **Is Active**.
    
    A record must be active before you can use it.
5. Click **Save**.
6. Under the **Related** section, associate the Ad Page Layout Type with one or more Ad Space Specifications.
    1. Click **New** under Ad Space Specifications.
    2. Enter the name and type, and specify the section, sub-section, page, and position for the new Ad Space Specification.
    3. Click **Save**.