---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe84f48f8a97fee1bae37653d2e49ab7ed1bba44ddeccd6710a8abc2450db8ff
title: DatePicker Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_datepicker_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_datepicker_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76f9dc9883dc4e969f55f51e7516175842ea35c3ca900ae73db70d70059bef8e
description: The DatePicker control element defines a special UI control that lets the user select a date value.
products:
  - Consumer Goods
release: "264"
---
# DatePicker Control

The DatePicker control element defines a special UI control that lets the user select a date value.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the DatePicker control attributes.

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| name | Identification of this DatePicker | Any String | yes |
| disabled | Indicates whether the DatePicker control is enabled. If this attribute is used, all edit and access rights configurations that control the access to this UI element are suspended. | Boolean | no |

The DatePicker control element can contain these sub-elements.

- Bindings
- Resource

## Bindings

The DatePicker control Bindings node consists of binding elements that can be used in the DatePicker control element.

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Describes the actual UI element. | string \[RootLabel; ShowCategory; AddItem\] |
| binding | Source of the binding. | string |
| bindingMode | Binding mode is used to control the updating process. | string \[ONE\_WAY or TWO\_WAY or ONE\_TIME\] |

## Resource

The DatePicker control node consists of binding resource elements that can be used in the DatePicker control element. 

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Describes the actual UI element. | string \[Label\] |
| type | Defines how the resource is shown. | string \[Label\] |
| Id | The Id is used to map the localized resource and the actual element in the UI. | string |
| defaultLabel | One default value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | string |

Sample XML Code.

```
<DatePickerField name="DatePickerCtrl" disabled="false">
             <Bindings>
               <Resource target="Label" type="Label" defaultLabel="defaultLabel" id="labelId" />
               <Binding target="Value" binding="valueBinding" bindingMode="TWO_WAY" />
             </Bindings>
</DatePickerField>
```