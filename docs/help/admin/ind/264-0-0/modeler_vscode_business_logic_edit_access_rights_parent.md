---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 456ce5d95c815767d20fd4f3fae4d2c76da19648e7b991d45456b8d4dbf30a54
title: Edit and Access Rights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_logic_edit_access_rights_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_access_rights_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0df3b38677f7243dc83c7d895b3a189b8d28678b4a08db89283da17e21c136a
description: Control the edit and access rights for UI elements directly in the UI contract for certain UI elements, and indirectly via business objects and their simple properties.
products:
  - Consumer Goods
release: "264"
---
# Edit and Access Rights

Control the edit and access rights for UI elements directly in the UI contract for certain UI elements, and indirectly via business objects and their simple properties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

To set the edit and access rights directly on a UI element, use binding attributes.

To set the edit and access rights for business objects or simple properties, use the AclObjectType and AclPermission objects in business logic.

- **[Edit and Access Rights for UI Elements](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_acces_rights_for_ui_elements.htm&release=264.0.0&type=5)**  
    In UI contracts, use bindings to apply edit and visibility permissions to UI elements such as buttons, tabs, and context menu items.
- **[Edit and Access Rights for Objects and Properties](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_acces_rights_for_objects_properties.htm&release=264.0.0&type=5)**  
    Use AclObjectType to control the access to certain types of business objects and business object attributes.
- **[Role-Based Edit and Access Rights](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_access_role_based_rights.htm&release=264.0.0&type=5)**  
    Set the edit and access rights for unbound UI controls, business objects, and business object properties.