---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 407a2b1823d6e2c0da7cda96cce0eeb5e29da27617d1e616f596506e0231f022
title: Bindings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contract_bindings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_bindings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb42d597142d77f120a2d18bb74903da5218a9738c09408175a044dd86c26325
description: The Bindings element defines a container element that contains all resource and binding data for UI controls. It has no attributes.
products:
  - Consumer Goods
release: "264"
---
# Bindings

The `Bindings` element defines a container element that contains all resource and binding data for UI controls. It has no attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The `Bindings` element can contain these elements:

- Resource
- Binding

## Sample Code

```
<!-- left out details for brevity -->
            <Bindings>
              <Resource target="Label" type="Label" id="InitiatorId" defaultLabel="Initiator" />
              <Binding target="Value" binding="ProcessContext::NotificationDetail.usrName" bindingMode="ONE_WAY" />
            </Bindings>
```

- **[Binding](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_binding.htm&release=264.0.0&type=5)**  
    You can use the `Binding` to bind values from the objects to the UI. Different binding modes are used to control the updating process of the values in the UI and objects.
- **[Resource](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_resource.htm&release=264.0.0&type=5)**  
    The `Resource` element is used to bind localized texts, labels, images, and so on, into the UI. The default value is shown if there are no localized files for the selected language.
- **[Binding Modes](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contracts_bindings_binding_modes.htm&release=264.0.0&type=5)**  
    This topic lists the binding modes available for the `Resource` and `Binding` elements.
- **[Dynamic Binding Type](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contracts_bindings_dynamic_binding_type.htm&release=264.0.0&type=5)**  
    The `Dynamic` Binding type is used to handle heterogeneous data in lists. It allows the usage of different UI controls for each list item. You can use the `Dynamic` Binding type by setting the `type` Binding element attribute as `Dynamic`.