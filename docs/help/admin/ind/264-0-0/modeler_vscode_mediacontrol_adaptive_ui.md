---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 511ea8cded3cdcbd7b7432d6a93c05f9dd77ae594a22d099c6c8eb5917c25ede
title: MediaControl
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_mediacontrol_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_mediacontrol_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92ce0c60b606cb47ce266bb76bd0c2e4678f9919f9695c1262660fbda219135d
description: A MediaControl is available in GroupElement control as a child control with one occurrence in the Adaptive UI.
products:
  - Consumer Goods
release: "264"
---
# MediaControl

A MediaControl is available in GroupElement control as a child control with one occurrence in the Adaptive UI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the MediaControl attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of control. | string | Yes | Uniqueness (contract). |
| disabled | Specifies if the MediaControl UI element is enabled or disabled. | boolean | No | Boolean (true | false). |

## MediaControl Bindings

The Bindings element consists of the Resource and Binding elements. The table lists the targets that are supported for the Resource and Binding elements in the MediaControl element.

   
| Target | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| MediaPath | Defines the resource path to the media file. | string (Text) | Yes |
| Type | Defines the MIME type or category of the media. | string (Text) | Yes |

Sample XML Code

```
<MediaControl name="StoreFrontPhoto" disabled="false">
  <Bindings>
    <Binding target="MediaPath" type="Text" binding="ProcessContext::MainBO.mediaPath" bindingMode="ONE_WAY" />
    <Binding target="Type" type="Text" binding="ProcessContext::MainBO.mediaType" bindingMode="ONE_WAY" />
  </Bindings>
</MediaControl>
```