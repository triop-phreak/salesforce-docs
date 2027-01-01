---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7f8f991c2ba4aa73d963e9e1251dadb75fb7172fa7ed87a9bf132a1ef51e1ab
title: Restrict the Delete Action using Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_restrict_the_delete_action_with_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_restrict_the_delete_action_with_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fba34bdae008d92b432269294e8aed1d4764c6689e1aea5900b3d6309a659a6
description: You can restrict the delete action of media placements in a media plan using Flexcards.
products:
  - Media
release: "264"
---
# Restrict the Delete Action using Flexcards

You can restrict the delete action of media placements in a media plan using Flexcards.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

The following Flexcards contain the attributes that restrict the deletion of media placements in a media plan.

- sfiAdsDigitalGrid
- sfiAdsTvGrid
- sfiAdsRadioParentGrid
- sfiAdsPrintGrid

You can use the restrictDeleteNode and restrictDeleteNodeValues attributes within the Flexcards as inputs to the embedded handler Lightning Web Components. These attributes within the Flexcards determine whether the delete action is restricted at the line item level or the media plan level. By default, restrictDeleteNode and restrictDeleteNodeValues have these values:

 
| Attribute Name | Attribute Value |
| --- | --- |
| restrictDeleteNode | Action |
| restrictDeleteNodeValues | \["Existing","Change"\] |

Depending on these values, the action to delete isn't available for the line items that have the value of Existing or Change for the Action data node. If you select a line item that has the specified combination of values for restrictDeleteNode and restrictDeleteNodeValues, and click **Delete**, then a message appears stating that the line item can't be deleted.

You can edit the values for restrictDeleteNode and restrictDeleteNodeValues to restrict the delete action for your unique scenario.