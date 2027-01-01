---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1224703263df11592dc042e19a5232e61fa2dd358f00b07dc5207a79d133fb0
title: Explore Bulk Actions for Ad Placements in Media Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_plan_grid_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_grid_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e57fe2f941391a3aef21df7255d68ce22c3cea95d1bf03aca3d98d32dad298b
description: Media planners can use a set of bulk actions to easily accomplish frequently performed tasks for multiple ad placements in a media plan.
products:
  - Media
release: "264"
---
# Explore Bulk Actions for Ad Placements in Media Plans

Media planners can use a set of bulk actions to easily accomplish frequently performed tasks for multiple ad placements in a media plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Add Placements

Media planners can open the ad product and service portfolio of the publisher and select the ad placements and services that they want to include in the media plan. When media planners add placements in a media plan for the first time, the must select the price book that decides the pricing of the ad products and services they want to add to the media plan.

To help media planners easily find ad products and services they are looking for, media planners can first select the catalog from which they want to add placement and then navigate across categories to find the placements that they want to add. The Browse Products modal enables media planners to add all the placements from multiple categories at once or select individual placements that they want to add from the different categories.

## Apply Targeting Template

Media planners can select two or more ad placements in a media plan and apply a targeting criteria template to the selected ad placements. The bulk action works in the identical way as applying a targeting template to one ad placement from the Targeting tab of the Line Item Configuration panel. To understand how targeting templates are applied to ad placements, see [Targeting Criteria Templates in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_panel_explore_targeting.htm&release=264.0.0&type=5 "On the Targeting tab, media planners can configure the targeting criteria for ad placements. The Targeting tab also displays the preset targeting criteria for ad placements that the ad sales admin has configured.").

## Check Availability

Media planners can select one or more ad placements in a media plan and check the availability status of the ad placements on the publisher's external ad server instance. The availability status helps media planners take an informed decision about the number of units of the ad placement to include in the media plan based on the available inventory.

The Check Availability bulk action requires the system integrators to integrate the action with the publisher's ad server instance. See [Integration to Show Availability of Ad Placements in Media Plans](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_availability.htm&release=264.0.0&type=5 "Advertising Sales Management provides media planners the ability to check the status of ad placements in the publisher's external ad servers while preparing media plans. The availability status is represented by icons on the Available Status column of the Ad Placements table in media plans. System integrators with the help of admins must complete a set of tasks to display availability status of ad placements in media plans.").

## Refresh

After media planners make changes to the configuration of ad placements such as adjusting the revised price, media planners can refresh the Ad Placement table to view the latest ad placement details.