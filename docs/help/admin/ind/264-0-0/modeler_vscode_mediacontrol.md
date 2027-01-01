---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae579b6c0bf9b5748fd27f2035fcd98cbc00a55bf36cee41fb0190d887470087
title: MediaControl
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_mediacontrol.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_mediacontrol.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab279de8556660c52bc6ea44b70df649dba26ac0d8ecec2ce78e1e1f1ff008db
description: A MediaControl is available in GroupElement control as a child control with one occurrence.
products:
  - Consumer Goods
release: "264"
---
# MediaControl

A MediaControl is available in GroupElement control as a child control with one occurrence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

To experience the adaptive version of this feature, see [MediaControl](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_mediacontrol_adaptive_ui.htm&release=264.0.0&type=5 "A MediaControl is available in GroupElement control as a child control with one occurrence in the Adaptive UI.").

The table lists the MediaControl attributes.

    
| Attribute | Description | Value or Pattern | Required? | Validation |
| --- | --- | --- | --- | --- |
| name | Identifier of control | string | yes |  uniqueness (contract) |
| disabled | Specifies if the MediaControl UI element is enabled or disabled. | boolean | no |   |

## MedControl Bindings

The Bindings element consists of the Resource and Binding elements. The table lists the targets that are supported for the Resource and Binding elements in the MediaControl element.

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Defines the path of the Media control. | string \[Label; Value\] |
| type | Defines how the resource is shown. | string \[Label; Text\] |
| binding | Source of the binding. | string |
| bindingMode | Binding mode is used to control the updating process. | string \[One Way\] |

Sample XML code

```
<MediaControl name="" disabled="true|false">
  <Bindings>
    <Binding target="MediaPath" type="Text" binding="" bindingMode="ONE_WAY" />
    <Binding target="Type" type="Text" binding="" bindingMode="ONE_WAY" />
  </Bindings>
</MediaControl>
```