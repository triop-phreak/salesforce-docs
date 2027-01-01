---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41f700d8080f41b61e26998ba9c9cdf5e7455609a3d661b22470f31a2595a05d
title: Edit and Access Rights for UI Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_logic_edit_acces_rights_for_ui_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_acces_rights_for_ui_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3cb6e72b1e43c89754e0afb4318000cac420a2c0a61e82b82adb19e593793f4
description: In UI contracts, use bindings to apply edit and visibility permissions to UI elements such as buttons, tabs, and context menu items.
products:
  - Consumer Goods
release: "264"
---
# Edit and Access Rights for UI Elements

In UI contracts, use bindings to apply edit and visibility permissions to UI elements such as buttons, tabs, and context menu items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

In a binding, the values of the attributes type and target are always set to Editable or Visible. The permission itself is either true or false, depending on the value from the binding source. Then there’s either a binding attribute or a call attribute.

## Buttons and Tabs

For buttons (directly visible menu items) and tabs (<Tab>), the permission bindings, Editable and Visible, have a call attribute or a binding attribute. The binding attribute can be a process context variable, or the simple property of a business object. For syntax details, see the Context Menu section. The call attribute calls a method that determines the editability or visibility of the menu item or tab. A parameter is optional. The method returns a boolean value.

```
<MenuItem directlyVisible="true" itemId="completeCall">
    <Bindings>
        <Binding type="Visible" target="Visible" call="ProcessContext::MainBO.getButtonVisibility">
    <Parameters>
        <Input name="token" type="Literal" value="btnComplete" />
    </Parameters>
    </Binding>
        <Resource target="Text" type="Label" id="completeCallId" defaultLabel="Complete Call" />
        <Resource target="Icon" type="Image" id="CheckCircleGrey24" defaultImage="light/done2_24.png" />
    </Bindings>
</MenuItem>
```

## Context Menus

For a context menu, the permission bindings, Editable and Visible, have a binding attribute that is based on a simple property of type DomBool from the data source of the context menu. The value of these bindings can be manipulated in the load method for the data source.

```
<ContextMenu>
  <Bindings>
    <Binding target="DataSource" binding="ProcessContext::ContextMenuList.Items[]" bindingMode="ONE_WAY" />
  </Bindings>
 <Items name="ContextMenuItems">
    <Bindings>
   <Binding target="Icon" type="Image" binding=".actionImg" />
   <Binding target="Text" type="Label" binding=".actionId" />
   <Binding type="Editable" target="Editable" binding=".actionEnabled"/>
   <Binding type="Visible" target="Visible" binding=".actionVisible"/>
  </Bindings>
 </Items>
</ContextMenu>
```