---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f647eb9c482c69263295a71b9f711a7ff2485d2ec0aacf5729d0eb96bd20bc7
title: Enable Explicit Pricing for Media Placements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_about_explicit_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_about_explicit_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09636d6e4ac79c16a7ff09ada78d5cc4127302c81c7923774f781db3af52f4b3
description: By default, every time you update an attribute of a media placement, the call to calculate the price is triggered. For performance efficiency, enable explicit pricing to reduce the number of triggered calls.
products:
  - Media
release: "264"
---
# Enable Explicit Pricing for Media Placements

By default, every time you update an attribute of a media placement, the call to calculate the price is triggered. For performance efficiency, enable explicit pricing to reduce the number of triggered calls.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

With explicit pricing, you can update multiple attributes of a media placement at a time. When you click **Calculate**, the media planning grid triggers a call to calculate the placement price. As you ad business scales up, enable explicit pricing to improve performance efficiency.

To enable explicit pricing, follow these instructions:

## Create the ExplicitPricing Custom Setting

Disable attribute-based pricing through the ExplicitPricing custom setting.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From Setup, in the Quick Find box, enter Custom Settings and then select **Custom Settings**.
2. Click Manage next to Media Configuration.
3. Enter ExplicitPricing as the name.
4. Select **True** as the setup value.
5. Save your changes.

## Row Elevation in the Media Planning Grid

The FieldToEnableRowElevation and the suppressRowEdit attributes determine the fields that can be edited on the media placement configuration grid when explicit pricing is enabled.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

After you enable explicit pricing, you can enable row elevation in the media planning grid. With row elevation, when you edit a media placement, that particular row is elevated, and you can edit all attributes for the placement in one go. When you're ready to save your changes, click **Calculate**, and the media planning grid triggers a call to calculate the price of the configured placement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note This feature is available only when explicit pricing is enabled in your org, and if the AdQuoteLineItem record is created for the line item.

To support row elevation, the fieldToEnableRowElevation attribute is added to sfiAdsDataGrid on all applicable Flexcards, with the value set to AdQuoteLineId. This validates whether the AdQuoteLineId is present for the placement that's edited, and explicit pricing is enabled in the org. When a row is elevated, you can't edit the cells in any other row.

Some fields in the media planning grid don't use attribute-based pricing, and use a different logic to calculate the price of the placement. To disable edits to these cells when the row is elevated, the value of suppressRowEdit is set to true in the media planning grid configuration. An example of this is the One Time Charge column across all media types in the planning grid. Since this column uses a logic that's different from that of attribute-based pricing, and the value of this cell does not affect the attribute-based price of the placement, the value of suppressRowEdit for this column is set to True in the grid configuration. When the row is not elevated, use the Edit icon to add values to these cells.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note For explicit pricing, ensure that OT\_STD\_PRC is added as an output of the AdSalesPricing expression set, and that the value passed to OT\_STD\_PRC isn't zero.