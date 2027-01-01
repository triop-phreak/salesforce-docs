---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8969cec63e492af754dbe95c9d8a21b84b258116241e9a66f006ac72374409ef
title: GroupElement Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_groupelement_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_groupelement_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3992f7177f5360490a2991f78500138f8504de6671f6f8266a0e8581ef395ea
description: The GroupElement element defines a container element that contains arbitrary UI control elements.
products:
  - Consumer Goods
release: "264"
---
# GroupElement Control

The GroupElement element defines a container element that contains arbitrary UI control elements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

To experience the adaptive version of this feature, see [GroupElement Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_groupelement_adaptive_ui.htm&release=264.0.0&type=5 "The GroupElement organizes individual form fields and input controls into structured visual groups. It supports compact read-only presentation, stacked editable layouts, and high-density two-column grids.").

The table lists the GroupElement control attributes.

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| name | Identification of this GroupElement | Any String | yes |

The GroupElement control contains the Bindings Resource sub-element. The Binding Resource sub element consists of binding elements that can be used in the GroupElement control.

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Describes the actual UI element. | string \[Title\] |
| type | Defines how the resource is shown. | string \[Label\] |
| Id | The Id is used to map the localized resource and the actual element in the UI. | string |
| defaultLabel | One default value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | string |

Sample XML Code.

```
<GroupElement name="GroupElementCtrl">
             <Bindings>
               <Resource target="Title" type="Label" id="labelId" defaultLabel="defaultLabel" />
             </Bindings>
</GroupElement>
```