---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1e8bb9d8d12162c30efe81b44620236902ccb50e95f9536f8f5da61350b79e9
title: Role-Based Edit and Access Rights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_logic_edit_access_role_based_rights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_access_role_based_rights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9780b28925fdb61cd0c6bd15bf0a2783b48001609174b6c8d0d3c137f0ceffb1
description: Set the edit and access rights for unbound UI controls, business objects, and business object properties.
products:
  - Consumer Goods
release: "264"
---
# Role-Based Edit and Access Rights

Set the edit and access rights for unbound UI controls, business objects, and business object properties.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Rights for Unbound UI Controls

In UI contracts, you can set attributes on select UI controls to determine whether they’re visible or editable based on the user roles of the user. You can either specify the required user roles individually, or select all of the user roles together. By default, all roles have edit and view rights for the relevant UI controls.

An unbound UI control isn’t bound to a business object, such as an ImageButton or a MenuItem. These unbound UI controls support user role-based edit and access rights:

- Image buttons
- Tab
- Menu items

## Rights for Business Objects and Business Object Properties

In business logic, you can use user roles (actors) to control the edit and access rights to business objects and their properties. Four framework functions are available for this purpose. These functions are made available by the FrameworkUser class of the framework. The current application user business object is derived from this class if the baseClass property of BoUser has the value, FrameworkUser:

```
<BusinessObject name="BoUser" generateLoadMethod="false" xmlns="BoSchema.xsd" schemaVersion="1.1" baseClass="FrameworkUser" OERReference="UsrUser">
```

In the advanced editor in Consumer Goods Cloud Modeler, you can maintain baseClass as a property of a business object.

## Example: Using hasRole() to Verify and Assign Edit and Access Rights

The example shows the basic steps for using the FrameworkUser method, hasRole(), to verify a user's roles and to set the edit and access rights on the properties of a business object.

In the relevant process contract, in a Logic action, pass the application user as an input parameter to the business logic contract that handles the edit and access rights verification.

```
<Parameters>
  <Input name="user" value="ApplicationContext:user" />
</Parameters>
```

In the business logic contract, handle the passed user:

```
<MethodInput name="user" type="BoUser" />
```

Verify the user for the existence of a particular role by using hasRole():

```
var bHasRole = user.hasRole("MobileDSDDriver");
```

Based on the results of the verification, assign edit and access rights to a business object or to the simple properties of an individual business object.

```
if (bHasRole === false) {
    var aclBoOrderRole = me.getBoOrderRole().getACL();
    
        aclBoOrderRole.addRight(AclObjectType.PROPERTY, "ordererType", AclPermission.VISIBLE);
        aclBoOrderRole.addRight(AclObjectType.PROPERTY, "sdoMetaBlocked", AclPermission.VISIBLE);
}
```