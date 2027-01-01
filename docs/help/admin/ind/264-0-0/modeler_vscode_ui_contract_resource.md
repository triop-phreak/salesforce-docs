---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdc4947835950dbebe8a1f60d7ecb9e8688f02bc933550389c1802e4e15ed825
title: Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contract_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25f9f90450ddd483eb2818add345f158825b82bc2d4a492f72ff4c54b6ca149e
description: The Resource element is used to bind localized texts, labels, images, and so on, into the UI. The default value is shown if there are no localized files for the selected language.
products:
  - Consumer Goods
release: "264"
---
# Resource

The `Resource` element is used to bind localized texts, labels, images, and so on, into the UI. The default value is shown if there are no localized files for the selected language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Attributes

The table lists the common attributes available for the `Resource` element.

   
| Attribute | Description | Values | Required? |
| --- | --- | --- | --- |
| target | The target describes what the actual UI element is. | Depends on the UI element, that is, title, Info, Text, or Image. | Yes |
| type | The type defines how the resource is shown. | Info, Text, Label, or Image. | Yes |
| defaultLabel | One default value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | Depends on the type. | No |
| id | The ID that is used for mapping the localized resource and the actual element in the UI. | Any string. | Yes |
| bindingMode | The binding mode that is used to control the updating process. | ONE\_TIME, ONE\_WAY, or TWO\_WAY. | No. By default, it is set to ONE\_TIME |
| wrapping | Only applies if `type` = `Label`. Determines whether a long line of text is wrapped (true) or trimmed (false). | True or false (default). | No |

## bindingModes

 
| bindingMode | Description |
| --- | --- |
| ONE\_WAY | Updates the value displayed in the UI if the value in the object changes. |
| TWO\_WAY | Updates both the value displayed in the UI and the value in the object if one of the values changes. |
| ONE\_TIME | The value in the object is written one time into the UI. Nothing is updated if one of the values changes. |

The following code sample shows the usual XML syntax:

```
<Bindings>
<Resource target="Title" type="Label" id="startOfDayLabelId" defaultLabel="Start of Day" />
</Bindings>
```