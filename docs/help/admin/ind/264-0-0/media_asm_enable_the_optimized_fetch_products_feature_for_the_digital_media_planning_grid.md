---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0ef42e41a38058ff195dd16c7c213be994694064c77d940daed53e22aa0b512
title: Enable the Optimized Fetch Products Feature for the Digital Media Planning Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_enable_the_optimized_fetch_products_feature_for_the_digital_media_planning_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature_for_the_digital_media_planning_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7458206ba4ec0f528a17239a2ad461bbe0070e73524e74ce47e0536a9d5e6957
description: For better usability and app response times, update the sfiAdsDigitalGrid Flexcard.
products:
  - Media
release: "264"
---
# Enable the Optimized Fetch Products Feature for the Digital Media Planning Grid

For better usability and app response times, update the sfiAdsDigitalGrid Flexcard.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select OmniStudio FlexCards.
2. Open **sfiAdsDigitalGrid**.
    
    To edit a version of a Flexcard, first deactivate that version of the card.
3. In the Pagination Grid card, select **sfiAdsDigitalPaginationHandler**.
4. In the Properties pane, add a new attribute `lwcApiVersion`, and set the value at 250 or higher.
5. In the Pagination Grid card, select **sfiAdsDataGrid**.
6. In the Properties pane, in the JSON value for asmColumns, for the fieldName Product, change the value of type to `typeaheaddatesuggest`.
7. Save your changes and activate the version of the updated Flexcard.

Now, when you are adding a digital placement in the media planning grid, and when you begin to type a placement name, the media planning grid fetches products based on the keyword you type. If you don't see the product suggestions in the list, refresh the page for the enabled feature to take effect.