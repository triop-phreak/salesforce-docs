---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2d4a1d3f550744120c25c03c21025d62ad6b4bfd52eaa1ce61d8ecfffae99a6
title: Picture Quality Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_picture_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_picture_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab0b62fe75cd87fe2598c0e1f89b6da98712da47317ef1377582fbbb0e0b1006
description: Each picture quality value consists of three numeric values that are concatenated with a dash.
products:
  - Consumer Goods
release: "264"
---
# Picture Quality Resolution

Each picture quality value consists of three numeric values that are concatenated with a dash.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

For example, the picture quality value is 2048-1536-90. Here's the description of the numeric values.

 
| Picture Quality Value | Stands for |
| --- | --- |
| 2048 px | Maximum width in pixel. |
| 1536 px | Maximum height in pixel. |
| 90 | Percentage of compression quality. |

If you capture an image in landscape mode with the picture quality value as 2048-1536-90, then it results in a 2048 x 1536 pixel image with 90% JPG compression quality. If you capture an image in portrait mode with the picture quality value as 2048-1536-90, then then it results in a 1152 x 1536 pixel image with 90% JPG compression quality. Here's the summary of the details.

   
| Picture Quality | Configured Value | Actual Value in Landscape Mode | Actual Value in Portrait Mode |
| --- | --- | --- | --- |
| Small | 1024-768-80 | 1024-768 | 576–768 |
| Medium | 1440-1080-80 | 1440–1080 | 810–1080 |
| M-Large | 2048-1536-80 | 2048–1536 | 1152–1536 |
| H-Large | 2048-1536-90 | 2048–1536 | 1152–1536 |