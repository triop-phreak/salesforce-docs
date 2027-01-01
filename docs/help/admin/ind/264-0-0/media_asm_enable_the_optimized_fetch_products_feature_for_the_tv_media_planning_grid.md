---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 752aed764f7a83beb5314511712d383119fc5484f8b640168a7d4eb3d00db911
title: Enable the Optimized Fetch Products Feature for TV Media Planning Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_enable_the_optimized_fetch_products_feature_for_the_tv_media_planning_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature_for_the_tv_media_planning_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11771d29c2b01ea8323c32c47824d409c3c80eb4cdcf2084b105213d456bf249
description: For better usability and app response times, update the sfiAdsTvGrid Flexcard.
products:
  - Media
release: "264"
---
# Enable the Optimized Fetch Products Feature for TV Media Planning Grid

For better usability and app response times, update the sfiAdsTvGrid Flexcard.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards: | Omnistudio Admin |

1. From the App Launcher, find and select OmniStudio FlexCards.
2. Open **sfiAdsTvGrid**.
    
    To edit a version of a Flexcard, first deactivate that version of the card.
3. In the TV Grid Pagination card, select **sfiAdsLinearPaginationHandler**.
4. In the Properties pane, add a new attribute `lwcApiVersion`, and set the value at 250 or higher.
5. In the TV grid, with the pagination card, select the sfiAdsDataGrid Lightning Web Component. These steps must be completed for each of the sfiAdsDataGrid Lightning Web Components in sfiAdsLinearPaginationHandler.
6. In the Properties pane, in the JSON value for calendarColumns, for the fieldName ChannelName, change the value of type to `typeaheadsuggest`. For the fieldName ProgramName, change the value of type to `typeaheaddatesuggest`, suggestLabel to `Program`, and suggestInputPlaceholder to `Enter Program Name`.
7. In the JSON value for standardColumns, for the fieldName ChannelName, change the value of type to `typeaheadsuggest`. For the fieldName ProgramName, change the value of type to `typeaheaddatesuggest`, suggestLabel to `Program`, and suggestInputPlaceholder to `Enter Program Name`.
8. In the JSON value for **channelLedColumns**, for the fieldName ChannelName, change the value of type to `typeaheadsuggest`. For the FieldName ProgramName, change the value of type to `typeaheaddatesuggest`, suggestLabel to `Program`, suggestInputPlaceholder to `Enter Program Name`, and add an extra node `disableDateRange` with the value set to true.
    
    See [Customize the Optimized Fetch Products Feature](https://help.salesforce.com/s/articleView?id=ind.media_asm_customize_the_optimized_fetch_products_feature.htm&release=264.0.0&type=5 "Customize the optimized Fetch Products feature to show fewer or more options in the dropdown list, to require fewer or more characters before products are suggested, and so on.").
9. In the JSON value for **programLedColumns**, for the fieldName ChannelName, change the value of type to `typeaheaddatesuggest`, suggestLabel to `Media Channel`, suggestInputPlaceholder to `Enter Channel Name`. For the FieldName ProgramName, change the value of type to `typeaheadsuggest`, suggestLabel to `Program`, suggestInputPlaceholder to `Enter Program Name`, and add an extra node `disableDateRange` with the value set to true.
    
    See [Customize the Optimized Fetch Products Feature](https://help.salesforce.com/s/articleView?id=ind.media_asm_customize_the_optimized_fetch_products_feature.htm&release=264.0.0&type=5 "Customize the optimized Fetch Products feature to show fewer or more options in the dropdown list, to require fewer or more characters before products are suggested, and so on.").
10. Save your changes, and activate the version of the updated Flexcard.

Now, when you are adding a TV placement in the media planning grid, and when you begin to type a placement name, the media planning grid fetches products based on the search criteria. If you've followed all the steps and the feature is not enabled, refresh the page.