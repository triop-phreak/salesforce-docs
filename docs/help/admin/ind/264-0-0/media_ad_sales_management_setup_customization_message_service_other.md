---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8df7db22593e625deef4169555dd2b54ffa128d26d1e0e5a3bb9041bbfafa25
title: Ad Placement Table Refresh and Quick Action Execution with Message Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_message_service_other.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_message_service_other.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8307ea3d3f6ca2509f12183c19f96638d81f9c49e52fb1c834f1876819d51903
description: Admins can configure a message channel to refresh the information available in media plans whenever custom scheduled processes or asynchronous processes make changes to the information related to media plans. For each ad placement of media plans, a set of quick actions are available by default. Admins can add a custom quick action that invokes a message channel.
products:
  - Media
release: "264"
---
# Ad Placement Table Refresh and Quick Action Execution with Message Channels

Admins can configure a message channel to refresh the information available in media plans whenever custom scheduled processes or asynchronous processes make changes to the information related to media plans. For each ad placement of media plans, a set of quick actions are available by default. Admins can add a custom quick action that invokes a message channel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Message Channel for Media Plan Refresh

The lightning\_\_MediaASM\_GridRefreshNotification message channel supports Lightning Message Channel's subscribe method. The subscribe method enables admins to refresh the media plan after a custom process that run behind-the-scenes change the information available on media plans complete. The message channel ensures that information displayed on these sections of the media plan are refreshed with the latest information:

- Media Plan Summary component
- All ad placements in media plans OR specific ad placements in media plans

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example Gotham Media wants to ensure that media plans that are more than six moths old are automatically moved to the Abandoned status. To achieve this, the admin has added Abandoned as a picklist value in the Status field of the Quote object and added a Boolean type field named Abandoned. The admin has also added the boolean field to the Media Plan Summary component using its Ad Availability View Configuration record. The admin has scheduled a monthly flow to move quotes that are more than six months old to the Abandoned status and set the Abandoned field to True in the related ad quotes. The change in the ad quote invokes the lightning\_\_MediaASM\_GridRefreshNotification message channel to refresh the Media Plan Summary component with the checkbox selected for the Abandoned field.

## Message Channel for Ad Placement Quick Actions

The lightning\_\_MediaASM\_GridRowActionNotification message channel supports Lightning Message Channel's publish method. The publish method enables admins to trigger a custom process for an ad placement in a media plan.

To enable the invocation of the message channel, the admin must add a custom action in the Ad Availability View Configuration record that displays the quick actions for the ad placements in media plans. To learn about how to add custom quick actions to the related Ad Availability View Configuration record, see the Ad Placement Quick Action Customizations section in [Media Plan Customizations](https://help.salesforce.com/s/articleView?language=en_US&id=ind.media_ad_sales_management_configure_ad_availability_config_plan.htm).

When media planners or sales reps click the custom quick action, this information is sent to the message channel:

- Key of the quick action that's available on the related Ad Availability View Configuration record
- Information related to the ad placement's related quote line item such as number, product details, price and availability.
    
    For bundled products, the count of child ad placements is also provided.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example Gotham Media wants to ensure that the ad placements of a media plan go though a review with the legal team to ensure that the ad placement configurations are inline with the local laws and regulations of the advertisers. To send the configuration of ad placements to the legal team, the admin has set up a custom process. The custom process is executed when the media planners or sales reps click the Check Compliance quick action button for ad placements in media plan. The quick action executes the subscribe method of the lightning\_\_MediaASM\_GridRowActionNotification message channel and the custom process is triggered after receiving the ad placement configuration from the message channel.