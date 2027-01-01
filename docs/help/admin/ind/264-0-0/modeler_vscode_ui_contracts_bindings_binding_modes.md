---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c55350b6487b0e2d6421c51721385db96dc5c12d7ceb135dd494116c5f312abf
title: Binding Modes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contracts_bindings_binding_modes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contracts_bindings_binding_modes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aafa2722f45cb63f942d4cf4fd005c5c1d379c937b6d984fa173c58c9d270032
description: This topic lists the binding modes available for the Resource and Binding elements.
products:
  - Consumer Goods
release: "264"
---
# Binding Modes

This topic lists the binding modes available for the `Resource` and `Binding` elements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

 
| bindingMode | Description |
| --- | --- |
| `ONE_WAY` | Updates the value shown in the UI if the value in the object changes. |
| `TWO_WAY` | Updates both (the value shown in the UI and the value in the object) if one of the values changes. |
| `ONE_TIME` | The value in the object is written once into the UI. Nothing is updated if one of the values changes. |