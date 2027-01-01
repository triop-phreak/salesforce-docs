---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2f87032fc17b5885a6f29d083617229716c1013795799c38ba598d7a7b66543
title: Ad Spaces and Creatives Tab of Line Item Configuration Panel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_plan_panel_explore_creative.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_creative.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cef6152a7511880d5632c085a913b27882f7d0082ac076c065e69fff311ab93
description: On the Ad Spaces and Creatives tab, media planners can select the ad spaces where ad placements are planned to be served. Along with the ad space, the media planner can also select the creative sizes for the ad placements. The Ad Spaces and Creatives tab isn't applicable for ad placement bundles and services.
products:
  - Media
release: "264"
---
# Ad Spaces and Creatives Tab of Line Item Configuration Panel

On the Ad Spaces and Creatives tab, media planners can select the ad spaces where ad placements are planned to be served. Along with the ad space, the media planner can also select the creative sizes for the ad placements. The Ad Spaces and Creatives tab isn't applicable for ad placement bundles and services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Ad Spaces

When configuring the publisher's product portfolio in Salesforce, the ad sales admin associates simple ad products with the publisher's media property ad spaces where the ad product can be served. When a media planner adds an ad placement to a media plan, the ad spaces related to the ad placement automatically become available for media planners to select from.

If an ad sales admin marks an ad space as the default ad space for an ad product, the ad space is automatically added as an ad space for the ad placement. In cases when there are multiple default ad spaces or in cases where media planners want to explicitly ensure that a specific ad space doesn't serve an ad placement, the media planner can exclude the ad space for the ad placement. For excluded as spaces, the media planner can;t add creative sizes.

## Creative Sizes

After a media planners add the ad spaces for an ad placement, they can select the creative sizes to include for the ad space. After the media planners select the creative sizes, they can specify the details of the creatives that are planned to be served on the creative size:

- The count of creatives required for the creative size
- The companion creative that's planned to be served with the primary creative
- The orientation of the creatives

![Ad Spaces and Creatives tab of the Line Item Configuration panel in a media plan.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_plan_creative_tab.png)

If media planner aren't able to find the ad spaces or creative sizes they expect to see for an ad placement, they can ask the ad sales admin to associate the ad space with the ad product or associate the creative size with the ad space. See [Create Media Properties and Ad Attributes](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_properties_create.htm&release=264.0.0&type=5 "Add the details of your company's digital media properties where you serve advertisements to your customers. Also, add granular details about the spaces where ads are served on your media properties and map the dimensions of the creatives that are served with the ad spaces the creatives belong to.").

![Ad Space and Creatives for Videos](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Ad Space and Creatives for Videos

A media planner at Gotham Media has added a pre-roll video as an ad placement in a media plan. On the Ad Spaces and Creatives tab, the media planner adds the home page of the publisher's website as the ad space and then selects the creative size that represents the video player on the home page. As a companion creative, the media planner has added a button that will redirect to the advertiser's shopping site.