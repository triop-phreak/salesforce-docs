---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc970403f98301cc68dd0798b071935abf0f35c3c868e34fcaa5bc440fcd11af
title: TimePicker Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_timepicker_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_timepicker_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f490c5742d8d6882f244d2014189f75fd774a098c16946cc55f5d1d419300471
description: The TimePicker Control element defines a special UI control and the user can select time.
products:
  - Consumer Goods
release: "264"
---
# TimePicker Control

The TimePicker Control element defines a special UI control and the user can select time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the TimePicker control attributes.

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| name | Identification of this TimePicker | Any String | yes |
| disabled | Indicates whether the TimePicker control is enabled. If this attribute is used, all edit and access rights configurations that control the access to this UI element are suspended. | Boolean | no, defaults to false |

The TimePicker control element can contain these sub-elements.

- Bindings
- Resource

## Bindings

The TimePicker control Bindings node consists of binding elements that can be used in the TimePicker control element.

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Describes the actual UI element. | string \[RootLabel; ShowCategory; AddItem\] |
| binding | Source of the binding. | string |
| bindingMode | Binding mode is used to control the updating process. | string \[ONE\_WAY or TWO\_WAY or ONE\_TIME\] |

## Resource

The TimePicker control node consists of binding resource elements that can be used in the TimePicker control element. 

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Describes the actual UI element. | string \[Label\] |
| type | Defines how the resource is shown. | string \[Label\] |
| Id | The Id is used to map the localized resource and the actual element in the UI. | string |
| defaultLabel | One default value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | string |

Sample XML Code.

```
<TimePickerField name="TimePickerCtrl" disabled="false">
             <Bindings>
               <Resource target="Label" type="Label" defaultLabel="defaultLabel" id="labelId" />
               <Binding target="Value" binding="valueBinding" bindingMode="TWO_WAY" />
             </Bindings>
</TimePickerField>
```