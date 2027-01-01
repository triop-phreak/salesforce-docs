---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82b6086da6bd8121e72efcbc4f40130ee34de33de09649bd85e08f9b60a7ec13
title: destroyNoSwipeRegion Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_destroynoswipregion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_destroynoswipregion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6202f608f731c10c1bee334a7e19626d2ebbabe27904f5cad431111486e7de8d
description: Removes the region ID of an area of the screen where the presentation player ignores the swipe gesture.
products:
  - Life Sciences
release: "264"
---
# destroyNoSwipeRegion Function

Removes the region ID of an area of the screen where the presentation player ignores the swipe gesture.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

This function supports touch-based interaction and navigation and is available only in the Life Sciences Cloud mobile app. It's not supported on the desktop site, which uses standard UI controls, such as buttons and arrows.

## Syntax

```
PresentationPlayer.destroyNoSwipeRegion(regionId)
```

## Arguments

 
| Argument | Description |
| --- | --- |
| `regionId` | The ID of the region where the presentation player ignores the swipe gesture. |