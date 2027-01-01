---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a8f09402d9066f369fec7c025b5aee8c58f3370242c432a6650c71a2eaa799e
title: Stepper Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_stepper_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_stepper_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de8404148da4ab59152d998297b1490981d496e2f6316a4cf82b4028d2f38a36
description: The Stepper element defines an input control that uses a distinct range of values and provides control elements to navigate through these values. An example could be a number stepper that has a plus and a minus button that increase the value by a certain amount.
products:
  - Consumer Goods
release: "264"
---
# Stepper Control

The Stepper element defines an input control that uses a distinct range of values and provides control elements to navigate through these values. An example could be a number stepper that has a plus and a minus button that increase the value by a certain amount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the Stepper element attributes.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| name | Identifier of the Stepper element. | string | yes |
| disabled | Specifies if the SelectionBox element is enabled or disabled. | boolean | no, default false |

## Stepper Bindings

The Bindings node consists of Binding elements that can be used in the Stepper element. 

    
| Attribute | Description | Type | Binding Source | Required |
| --- | --- | --- | --- | --- |
| Label | The title to display for the stepper. | Label | Any label resource available in the project or an arbitrary string. | no, defaults to no label displayed |
| Value | The data to show in the stepper. | Any data | Any data that supports add and subtract operations | yes. |
| StepSize | The amount to increase or decrease the value in the stepper. | Any data | Any data that is supports the add and subtract operations on the value data. | no, defaults to 1. |

## Resource

The stepper Resource node consists of resource elements that can be used in the stepper control element. The table list the attributes of the stepper Items node

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Describes the actual UI element. | string \[StepSize|Value\] |
| type | Defines how the resource is shown. | string \[Integer|Decimal|SmallInteger\] |
| Id | The ID is used to map the localized resource and the actual element in the UI. | string |
| defaultLabel | One default value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | string \[ONE\_WAY/TWO\_WAY/ONE\_TIME\] |
| bindingMode | Only applies if type = Label. Determines whether a long line of text is wrapped (true) or trimmed (false). | string |
| defaultLabel | One default value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | string |
| labelId | The ID that is used for mapping the localized resource and the actual element in the UI. | string |

Sample XML Code

```
<Stepper name="StepperCtrl" disabled="false">
             <Bindings>
               <Resource target="Label" type="Label" defaultLabel="defaultLabel" id="labelId" />
               <Binding target="Value" type="Integer" binding="valueBinding" bindingMode="TWO_WAY" format=".0" />
               <Binding target="StepSize" value="2" />
             </Bindings>
</Stepper>
```

![Stepper control on the CG mobile app to modify item quantity.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/stepper_control_sample.png)