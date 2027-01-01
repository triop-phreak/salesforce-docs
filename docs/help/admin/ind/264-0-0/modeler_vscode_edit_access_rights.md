---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ee203b2281b05f165f5d2730eb918c5114787521a5ea8d25fdb204a9904540b
title: Edit and Access Rights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_edit_access_rights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_edit_access_rights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 709de8a42ee2ff44eb9dbfd7851ee4073739aaa6088e6ebe2484915357bf24d2
description: The call attribute in permission bindings for buttons and tabs determines the editability or visibility of the menu item or tab.
products:
  - Consumer Goods
release: "264"
---
# Edit and Access Rights

The call attribute in permission bindings for buttons and tabs determines the editability or visibility of the menu item or tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

For buttons (directly visible menu items) and tabs, the permission bindings, Editable and Visible, have a call attribute. The call attribute calls a method that determines the editability or visibility of the menu item or tab. A parameter is optional. The method returns a boolean value.

For a context menu, the permission bindings Editable and Visible have a binding attribute that’s based on a property of the type DomBool from the data source of the context menu. You can manipulate the value of these bindings in the load method for the data source.

   
| **Name** | **Description** | **Values** | **Required**? |
| --- | --- | --- | --- |
| Visibility Type | Defines the visibility permission for the UI element | Binding, Call, and None | No |
| Visibility Binding | Defines the binding value for the UI element | String | Yes, if Visibility Type=Binding |
| Visibility Call | Defines the call method for the visibility of the UI element | String | Yes, if Visibility Type=Call |
| Visibility Parameters | Defines the parameters for the call method | String (multiline) | Optional |
| Editability Type | Defines the editability permission for the UI element | Binding, Call, and None | No |
| Editability Binding | Defines the binding value for the UI element that is a simple property of the type DomBool from the data source of the context menu | String | Yes, if Editability Type=Binding |
| Editability Call | Defines the call method for the editability of the UI element | String | Yes, if Editability Type=Call |
| Editability Parameters | Defines the parameters for the call method | String (multiline) | Optional |