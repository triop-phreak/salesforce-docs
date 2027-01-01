---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2595ea025262ce16a6531baf7eb2a86e53e6adb9a488c3f5da805bbc4c9d6b79
title: Ad Sales Lifecycle Context Definition Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_context_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_context_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 304f461733ecf02beed7daba3df3abb3b76dbe59f6480b0def102cac87747460
description: The context definition that you've created by extending the MediaPlanTransactionContext context definition can be extended based on your business requirements. For example, you can add custom fields in objects such as Ad Quote Line and then map custom fields in the context definition to ensure that media planners and sales reps can add or update values for the custom fields in the media plan.
products:
  - Media
release: "264"
---
# Ad Sales Lifecycle Context Definition Customizations

The context definition that you've created by extending the MediaPlanTransactionContext context definition can be extended based on your business requirements. For example, you can add custom fields in objects such as Ad Quote Line and then map custom fields in the context definition to ensure that media planners and sales reps can add or update values for the custom fields in the media plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Example Gotham Media offers nuanced ad placement targeting options to advertisers and agencies. For certain advanced targeting options, Gotham Media charges an additional fee. To enable media planners and sales reps to add advanced targeting fee for media plan line items, the admin has added the Advanced Targeting Fee custom field in the Ad Quote Line object. Here's how the admin can customize their ad sales lifecycle context definition to ensure that media planners and sales reps can save the advanced targeting fees for ad placements in a media plan.

- A new Input and Output type number attribute is added to the MediaPlanLineItem child node named AdvancedTargetingFees.
- A context tag is added for the AdvancedTargetingFees attribute named .MediaPlanLineItemAdvancedTargetingFees
- The AdvancedTargetingFees attribute is mapped to the Advanced\_Targeting\_Fee\_\_c custom field in the Ad Quote Line object as part of QuoteEntitiesMapping.