---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ff947b42cced882ab7aa05d6320f4759ce1e434a693918562696f30babfc694
title: defineNoSwipeRegion Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_definenoswipregion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_definenoswipregion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8070a968c1d38a2e67416a1cd0bda22bf0ad81c3a120c7bc2ed86cc61d51ca3
description: Defines an area of the screen where the presentation player ignores the swipe gesture. This function enables field users to interact with dynamic content without interrupting the presentation or navigating accidentally.
products:
  - Life Sciences
release: "264"
---
# defineNoSwipeRegion Function

Defines an area of the screen where the presentation player ignores the swipe gesture. This function enables field users to interact with dynamic content without interrupting the presentation or navigating accidentally.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

This function supports touch-based interaction and navigation and is available only in the Life Sciences Cloud mobile app. It's not supported on the desktop site, which uses standard UI controls, such as buttons and arrows.

## Syntax

```
PresentationPlayer.defineNoSwipeRegion(regionId, x, y, width, height)
```

## Arguments

 
| Argument | Description |
| --- | --- |
| `regionId` | The ID of the region where users can't swipe. |
| `x` | The horizontal coordinate of the top-left corner of the area where users can’t swipe as an absolute position, in points. |
| `y` | The vertical coordinate of the top-left corner where users can’t swipe as an absolute position, in points. |
| `width` | The width of the area where users can’t swipe, in points. |
| `height` | The height of the area where users can’t swipe, in points. |

## Example

In this example, the ID is region.

```
IntelligentContentPlayer.defineNoSwipeRegion("region",50,50,100,100);
```