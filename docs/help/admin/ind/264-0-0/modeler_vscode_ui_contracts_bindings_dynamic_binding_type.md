---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fbfa34916a67407f441ef951c678d4c9b76df5931b6e7f8962a657c809ab9dc
title: Dynamic Binding Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contracts_bindings_dynamic_binding_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contracts_bindings_dynamic_binding_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c24b60ab3987f65b67ac6053b7a0ed1d1a80a5460b3553dd6bba9b69eeb65291
description: The Dynamic Binding type is used to handle heterogeneous data in lists. It allows the usage of different UI controls for each list item. You can use the Dynamic Binding type by setting the type Binding element attribute as Dynamic.
products:
  - Consumer Goods
release: "264"
---
# Dynamic Binding Type

The `Dynamic` Binding type is used to handle heterogeneous data in lists. It allows the usage of different UI controls for each list item. You can use the `Dynamic` Binding type by setting the `type` Binding element attribute as `Dynamic`.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

This table lists the properties available for the `Dynamic` Binding type.

  
| Attribute | Description | Mandatory |
| --- | --- | --- |
| `target` | Describes the actual UI element. | Yes |
| `type` | Defines the type in which the resource is displayed. `type=Dynamic` is the only applicable value. | Yes |
| `allowInitialValueEmpty` | If true, sets the default initial response in a picklist or toggle item, such as LoQuestion, as empty or blank. | No |
| `binding` | Refers to the source of the binding. | Yes (no if `target="DataSource"` and the desired datasource is a toggle -- see `toggleId`) |
| `bindingMode` | Refers to the binding mode used to control the updating process. | No, defaults to `ONE_TIME` |
| `toggleId` | Identifier of a domain. Note that domains are typically synchronized from the Web model via the `<DomainRepository>` contract. The corresponding target is often (but not always) `"DataSource"`. If `type="Dynamic"`, the `toggleId` is the data source attribute which specifies the actual `toggleId`. If the actual type is not a domain, then the `toggleId` attribute in the corresponding data source record is empty. | No |
| `typeField` | Refers to the data source attribute that specifies the actual type. | No |
| `minBinding` | Indicates the field in the data structure that contains the minimum allowed value. Only used for date and numeric fields. | No |
| `maxBinding` | Indicates the field in the data structure that contains the maximum allowed value. Only used for date and numeric fields. | No |
| `increment` | Increment value for the stepper. Each click on a stepper control increases or decreases the value by this amount considering the maximum value and minimum value defined. Only used for numeric fields. | No |
| `stepSizeBinding` | Indicates the field in the data structure that contains the step size value. Only used for numeric fields. | No |
| `formatBinding` | Indicates the field in the data structure that contains the format information. | No |
| `stepperEnabledBinding` | Indicates the field in the data structure that contains the information, if the stepper controls are shown. Only used for numeric fields. | No |