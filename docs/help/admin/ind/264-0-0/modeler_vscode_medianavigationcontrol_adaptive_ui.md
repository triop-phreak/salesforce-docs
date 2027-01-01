---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53289719496f23c4412b8c90aed05cab5376b24f32089a60506c145e78ab61f7
title: MediaNavigationControl
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_medianavigationcontrol_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_medianavigationcontrol_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 178a7a45b2639cb08e7e767e977dd2bae4497f95279713df49553c3854a26b75
description: MediaNavigationControl is a full-screen image and video viewer component providing pinch-to-zoom, horizontal swipe, and carousel navigation across media items.
products:
  - Consumer Goods
release: "264"
---
# MediaNavigationControl

MediaNavigationControl is a full-screen image and video viewer component providing pinch-to-zoom, horizontal swipe, and carousel navigation across media items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the MediaNavigationControl attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of the viewer control. | string | Yes | Unique within contract. |
| dataSource | Binding path to the media list. | string | Yes (in inline mode) | Requires schemaVersion >= 2.0. |

## MediaNavigationControl Bindings

The Bindings element consists of the Resource and Binding elements. The table lists the targets that are supported for the Resource and Binding elements in the MediaNavigationControl element.

   
| Target | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| MediaPath | Defines the resource path to the media file. | string (Text) | Yes |
| Type | Defines the MIME type or category of the media. | string (Text) | Yes |

Sample XML Code

```
<Section sectionName="viewer" sectionPattern="SingleAreaSection">
  <Area areaName="mainArea" areaPattern="SingleElementArea">
    <MediaNavigationControl name="PhotoViewer" dataSource="ProcessContext::MainBO.loPictures.Items[]">
      <Bindings>
    <Binding target="MediaPath" type="Text" binding=".attachmentBlob" bindingMode="ONE_WAY" />
    <Binding target="Type" type="Text" binding=".fileType" bindingMode="ONE_WAY" />
  </Bindings>
    </MediaNavigationControl>
  </Area>
</Section>
```