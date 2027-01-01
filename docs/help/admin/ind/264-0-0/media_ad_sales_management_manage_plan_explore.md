---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e9e55436bd0b47772297b295ca1abf64b96c03984c05fb5a9b2f5c937a400f5
title: Explore Media Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_plan_explore.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_explore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e6d90e56cf5341142e52dca99125c9f747d2a897a0714b61e2988873d315ade
description: While configuring a media plan and its ad placements, the media planner has a variety of options available to them. Media planners must understand how to work with media plans in Advertising Sales Management before they go ahead and configure their media plans.
products:
  - Media
release: "264"
---
# Explore Media Plans

While configuring a media plan and its ad placements, the media planner has a variety of options available to them. Media planners must understand how to work with media plans in Advertising Sales Management before they go ahead and configure their media plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Blank Media Plan

After media planners create a media plan and view the plan, the plan is almost a blank canvas with key information about the advertisement campaign that the plan is for.

![Blank media plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_plan_blank.png)

 
| callout | Description |
| --- | --- |
| 1 | On the highlights panel, media planners can view key advertisement campaign details such as the name of the advertiser or agency that the media plan is for and the name of the advertisement campaign. |
| 2 | On the Media Plan Summary component, media planners can view key information about the advertisement campaign. As the media planner proceeds to add ad placements to the media plan, the component starts display important KPIs related to the plan. |
| 3 | No ad placements are added to the media plan by default. Media planners use the Add Placements button on the media plan to add one or more ad placements to the media plan. |

## Ad Placement Table

After media planners add ad placements to a media plan, they can view key information about each ad placement on the Ad Placement table.

![Ad Placements table in a media plan.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_plan_placement.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8335e136">Callout</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8335e139">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d8335e136 ">1</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8335e139 ">After media planners add an ad placement to a media plan, they can click on the name
              of the ad placement to open the Line Item Configuration panel. The Line Item Configuration
              panel is like the control panel for ad placements. Media planners can manage all the
              configuration options of an ad placement from the Line Item Configuration panel.</td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d8335e136 ">2 and 3</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8335e139 ">
              <p>After the ad placement name, media planners can view placement details such as media
                type, ad request period, availability status on the company's external ad server instance,
                and pricing details.</p>
              <p>After a media planner adds an ad placement to the media plan, the
                media plan automatically runs the pricing procedure for Advertising Sales Management to
                decide the price of the ad placement. The pricing procedure considers all pricing aspects
                such as list price, revised price, ad server fees, media plan-specific discounts and
                product attribute-based discounts when calculating the net unit price of an ad placement.
                The net total price of an ad placement is calculating by multiplying the net unit price
                with quantity.</p>
              <p style="margin-bottom:0;"><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/ad_sales_management/media_plan_placement_price.png" alt="Price waterfall of an ad placement in a media plan."></span></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d8335e136 ">4</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8335e139 ">
              <p>The media planners can also perform quick action such as cloning or deleting ad
                placements. </p>
              <p style="margin-bottom:0;">If there are other tasks that media planners usually perform for ad
                placements in a media plan. the media planners can ask admins to add quick actions to
                launch task workflows. See <a href="https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_plan.htm&amp;release=264.0.0&amp;type=5">Ad Placement Quick Action Customizations</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>