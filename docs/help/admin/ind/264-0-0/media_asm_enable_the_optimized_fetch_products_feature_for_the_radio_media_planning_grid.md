---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dcb46f4f07f8c08c14c75df9245f59e01525fee5a522e820b378696c7dda7a2
title: Enable the Optimized Fetch Products Feature for the Radio Media Planning Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_enable_the_optimized_fetch_products_feature_for_the_radio_media_planning_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature_for_the_radio_media_planning_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e55477cc65b970a6fdcd26b5fea515d38f3821490cc7bda5074c0067e897e84
description: For better usability and app response time, update the sfiAdsRadioParentGrid Flexcard.
products:
  - Media
release: "264"
---
# Enable the Optimized Fetch Products Feature for the Radio Media Planning Grid

For better usability and app response time, update the sfiAdsRadioParentGrid Flexcard.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select OmniStudio FlexCard.
2. Open **sfiAdsRadioParentGrid**.
    
    To edit a version of a Flexcard, first deactivate that version of the FlexCard.
3. In the Pagination Grid card, select **sfiAdsRadioPaginationHandler**.
4. In the Properties pane, add a new attribute lwcApiVersion, and set the value at 250 or higher.
5. In the JSON value for calendarColumns, for the FieldName Channel Name, change the value of type to typeaheadsuggest, add the value of suggestLabel to Station, and suggestInputPlaceholder to Enter Station Name. Also, for the FieldName ProductName, change the value of type to typeaheaddatesuggest.
6. In the Pagination Grid card, select the first sfiAdsDataGrid Lightning Web Component.
7. In the JSON value for asmColumns, for the FieldName ChannelName, change the value of type to typeaheadsuggest, add the value suggestLabel to Station, and suggestInputPlaceholder to Enter Station Name. Also, for the FieldName ProductName, change the value of type to typeaheaddatesuggest.
8. Save your changes and activate the version of the updated Flexcard.

Now, when you are adding a radio placement in the media planning grid, and when you begin to type a placement name, the media planning grid fetches products based on the search criteria. If you don't see the product suggestions in the list, refresh the page for the enabled feature to take effect..