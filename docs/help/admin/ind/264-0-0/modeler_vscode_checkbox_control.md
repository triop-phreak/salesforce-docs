---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4807a3c4743fc6209300eb462da73b867496755f0ebe9db445f1a54fc143a464
title: Checkbox Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_checkbox_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_checkbox_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 573faaf71e0751db92f43e70590b759baffefa409c067e56009c7707d59e8782
description: The Checkbox Control element defines a checkbox UI control that can have a label and the user can select (check) or clear (uncheck).
products:
  - Consumer Goods
release: "264"
---
# Checkbox Control

The Checkbox Control element defines a checkbox UI control that can have a label and the user can select (check) or clear (uncheck).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the Checkbox element attributes.

   
| Attribute | Description | Value or Pattern | Validation |
| --- | --- | --- | --- |
| name | Identification of this Checkbox | String | yes |
| disabled | Indicates whether this control is enabled. If this attribute is used, all edit and access rights configurations that control the access to this UI element are suspended. | boolean | no |

The Checkbox element contains these sub-elements.

- Resource
- Bindings

## CheckboxControl Resource node

The CheckboxControl Resource node consists of Resource elements that can be used in the CheckboxControl element.

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Describes the actual UI element. | string \[RootLabel\] |
| type | Defines how the resource is shown. | string \[Label\] |
| Id | The ID is used to map the localized resource and the actual element in the UI. | string |
| defaultLabel | One default value can be set, depending on the type, that is, defaultText, defaultLabel, and defaultImage. | string |
| bindingMode | Only applies if type = Label. Determines whether a long line of text is wrapped (true) or trimmed (false). | string \[One Way\] |

## CheckboxControl Bindings node

The CheckboxControl Bindings node consists of Binding elements that can be used in the Checkbox Control element. 

  
| Attribute | Description | Value or Pattern |
| --- | --- | --- |
| target | Describes the actual UI element. | String\[checkedValue\] |
| binding | Source of the binding. | string\[valueBinding\] |
| bindingMode | Binding mode is used to control the updating process. | string \[One Way\] |