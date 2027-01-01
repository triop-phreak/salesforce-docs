---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49141ffb2d43fe830270047159939d8263027bdbd8f400c36a19dcab1bd43c88
title: Explore Media Plan Quick Actions in Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_manage_plan_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_manage_plan_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2ecfbe70eec2b279e0ad5352d61adc9bda417a5b1fbccf6ace6ddecab468a44
description: Media planners can use a set of quick actions to create reusable media plan templates and easily replicate existing media plans.
products:
  - Media
release: "264"
---
# Explore Media Plan Quick Actions in Advertising Sales Management

Media planners can use a set of quick actions to create reusable media plan templates and easily replicate existing media plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Save as Media Plan Template

The Save as Media Plan Template quick action enables media planners or sales teams create reusable templates that can be applied to other media plans. When a template is created from a media plan, these records and configurations are automatically included in the template:

- A new quote and ad quote are created for the template.
    
    To indicate that a quote belongs to a media plan template, the quote's Sales Transaction Type is set to Template.
- All the ad placements are added to the template and all the related records such as quote line items and ad quote line are created.
- The configuration of all the ad placements such as pricing, delivery settings, targeting, ad spaces, and attributes.
    
    All the related records such as ad quote line delivery schedules are also created.

## Apply Media Plan Template

The Apply Media Plan Template quick action enables media planners to apply a media plan template to a media plan. When a template is applied to a media plan, the ad placements from the template are added to the media plan and don't replace the media plan's existing ad placements.

The templates don't impact these configurations of the media plan:

- Related opportunity and account
- Start and end dates
- Status and stage
- Budget
- Media type

A template is applied to a media plan by an asynchronous process. After the process completes, a notification is sent.

## Copy Existing Media Plan

The Copy Existing Media Plan quick action enables media planners to add the ad placements from one media plan to another. The ad placements of the source media plan are added to the target media plan and don't replace the existing ad placements of the target media plan. Along with the ad placements, their related configuration is also copied from the source media plan to the target media plan.

The ad placements are added to the target media plan by an asynchronous process. After the process completes, a notification is sent.

## Clone

The Clone quick action enables media planners to clone the media plan that they are on and create a media plan. The new media plan inherits complete configuration of the cloned media plan including the name and ad placements. When a media plan is created by cloning another media plan, these records and configurations are created for the new media plan:

- A new quote and ad quote are created for the media plan.
    
    The quote is associated with the opportunity of the cloned media plan.
- Configuration such as budget, media type, and start and end dates are copied from the cloned media plan and added to the new media plan.
- Configuration of all the ad placements are copied from the cloned media plan and added to the new media plan.
    
    The records related to ad placement configuration such as ad quote line delivery schedules are created.

A new media plan is created by an asynchronous process. After the process completes, a notification is sent.

## Save as Draft Media Plan

The Save as Draft Media Plan quick action enables the media planners to save the quote as a draft with all their recent configuration changes. After the media plan is saved, the user is automatically redirected to the All Quotes list view.

## Edit Media Plan

The Edit Media Plan quick action enables media planners to change these configurations of the media plan: name, budget, start and end dates, and media type.

## Delete Media Plan

The Delete Media Plan quick action enables media planners to delete media plans that are no longer required.