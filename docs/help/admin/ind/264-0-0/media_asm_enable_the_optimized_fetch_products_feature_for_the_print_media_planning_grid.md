---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c3a1b68e504bc818949576ce1a11d0d91832bddca8347a31e75baa979a722e0
title: Enable the Optimized Fetch Products Feature for Print Media Planning Grid
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_enable_the_optimized_fetch_products_feature_for_the_print_media_planning_grid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_enable_the_optimized_fetch_products_feature_for_the_print_media_planning_grid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12343650752b91044cf1a881046d4f2a7d7612b9a971e330c83b01ac801c8cd5
description: For better usability and app response time, update the sfiAdsPrintGrid Flexcard.
products:
  - Media
release: "264"
---
# Enable the Optimized Fetch Products Feature for Print Media Planning Grid

For better usability and app response time, update the sfiAdsPrintGrid Flexcard.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select OmniStudio FlexCard.
2. Open **sfiAdsPrintGrid**.
    
    To edit a version of a Flexcard, first deactivate that version of the card.
3. In the Print Grid with pagination card, select **sfiAdsPrintPaginationHandler**.
4. In the Properties pane, add a new attribute lwcApiVersion, and set the value at 250 or higher.
5. In the Print Grid with Pagination card, select the first sfiAdsDataGrid Lightning Web Component.
6. In the JSON value for asmColumns, for the FieldName ChannelName, change the value of type to typeaheadsuggest, add the value suggestLabel to Publication, add the value of suggestInputPlaceholder to Enter Publication Name. Also, for the Fieldname ProductName, change the value of type to typeaheaddatesuggest.
7. Repeat the previous step for the other sfiAdsDataGrid Lightning Web Component in the Print Grid with Pagination card.
8. Save your changes and activate the version of the updated Flexcard.

Now, when you are adding a print placement in the media planning grid, and when you begin to type a placement name, the media planning grid fetches products based on the search criteria. If you don't see the product suggestions in the list, refresh the page for the enabled feature to take effect..