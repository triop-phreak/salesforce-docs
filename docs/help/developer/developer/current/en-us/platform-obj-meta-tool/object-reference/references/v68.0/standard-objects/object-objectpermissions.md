---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 359671423563eb54ba1deec70a2c51f30eaf7dea5adca75211cf22849d2ebe8a
title: ObjectPermissions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-objectpermissions.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectpermissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03f111f129bcffd526d2cda6e5c72f4770cd439edfa0b989e06ee1a73ec2934f
products:
  - Salesforce Platform
---
# ObjectPermissions

Represents the enabled object permissions for the parent PermissionSet.

To grant a user access to an object, associate an ObjectPermissions record with a PermissionSet that’s assigned to a user. ObjectPermissions records are only supported in PermissionSet, not in Profile.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only users with the View Setup and Configuration permission can access this object.

## Fields

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The `Id` of this object’s parent [PermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionset.md).

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** polymorphic
- **Refers to:** [MutingPermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mutingpermissionset.html), [PermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionset.html), [PermissionSetLicense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetlicense.html), [UserLicense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userlicense.html)

### PermissionsCreate

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** If `true`, users assigned to the parent PermissionSet can create records for this object. Requires `PermissionsRead` for the same object to be `true`.

### PermissionsCustomizeSetup

- **Type:** boolean

### PermissionsDelete

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** If `true`, users assigned to the parent PermissionSet can delete records for this object. Requires `PermissionsRead` and `PermissionsEdit` for the same object to be `true`.

### PermissionsDeleteSetup

- **Type:** boolean

### PermissionsEdit

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** If `true`, users assigned to the parent PermissionSet can edit records for this object. Requires `PermissionsRead` for the same object to be `true`.

### PermissionsModifyAllRecords

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** If `true`, users assigned to the parent PermissionSet can edit all records for this object, regardless of sharing settings. Requires `PermissionsRead`, `PermissionsDelete`, `PermissionsEdit`, and `PermissionsViewAllRecords` for the same object to be `true`.

### PermissionsRead

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** If `true`, users assigned to the parent PermissionSet can view records for this object.

### PermissionsViewAllFields

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 63.0
- **Description:** If `true`, users assigned to the parent PermissionSet can view all fields and field data for this object.

### PermissionsViewAllRecords

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** If `true`, users assigned to the parent PermissionSet can view all records for this object, regardless of sharing settings. Requires `PermissionsRead` for the same object to be `true`.

### PermissionsViewSetup

- **Type:** boolean

### SobjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The object’s API name. For example, `Merchandise__c`.

## Permission Dependencies

Some user permissions have dependencies on object permissions. For example, if a permission set has the “Transfer Leads” permission, it also has “Read” and “Create” on the leads object.

You can query from ObjectPermissions up to the parent PermissionSet object. For example:

```
SELECT Parent.Name, Parent.PermissionsTransferAnyLead, PermissionsRead, PermissionsCreate
FROM ObjectPermissions
WHERE SobjectType = 'Lead'
```

## Determining Object Access with “Modify All Data”

When using SOQL to query object permissions, be aware that some object permissions are enabled because a user permission requires them.

The exception to this rule is when “Modify All Data” is enabled. While it enables all object permissions, it doesn’t physically store any object permission records in the database. As a result, unlike object permissions that are required by a user permission—such as “View All Data” or “Import Leads”—the query still returns permission sets with “Modify All Data,” but the object permission record will contain an invalid ID that begins with “000”. This ID indicates that the object has full access due to “Modify All Data” and the object permission record can’t be updated or deleted. To remove full access from these objects, disable “Modify All Data” and then delete the resulting object permission record. This ensures that when using SOQL to find all the objects that have full access, it returns all objects that have this access regardless of whether it’s due to “Modify All Data” or because an administrator set full access.

For example, the following will return all permission sets that have “Read” on the Merchandise__c object, regardless of whether it’s explicitly defined on the object or implicitly defined through “Modify All Data.”

```
SELECT Id, Parent.label, SobjectType, PermissionsRead,
   Parent.PermissionsModifyAllData, ParentId
FROM ObjectPermissions
WHERE PermissionsRead = true and SobjectType = 'Merchandise__c'
```

## Nesting Object Permissions

You can nest ObjectPermissions in a PermissionSet query. For example, the following returns any permission sets where “Transfer Leads” is true. Additionally, the result set will include the “Read” object permission on leads. This is done by nesting the SOQL with an object permission query using the relationship name for object permissions: `ObjectPerms`.

```
SELECT Id,Name,PermissionsTransferAnyLead,
(SELECT Id, PermissionsRead from ObjectPerms where SobjectType='Lead')
FROM PermissionSet
WHERE PermissionsTransferAnyLead = true
```

As a result, it’s possible to traverse the relationship between the PermissionSet and any child-related objects (in this case, ObjectPermissions). You can do this from the PermissionSet object by using the child relationship (`ObjectPerms`, `FieldPerms`, and so on) or from the child object by referencing the PermissionSet with `Parent.permission_set_attribute`.

It’s important to consider when to use a conditional `WHERE` statement to restrict the result set. To query based on an attribute on the permission set object, nest the SOQL with the child relationship. However, to query based on an attribute on the child object, you must reference the permission set parent attribute in your query.

The following two queries return the same columns with different results, based on whether you use the child relationship or parent notation.

```
SELECT Id, Name, PermissionsModifyAllData,
(SELECT Id, SobjectType, PermissionsRead from Objectperms)
FROM PermissionSet
WHERE PermissionsModifyAllData=true
```

versus:

```
SELECT Id, SObjectType, PermissionsRead, Parent.Id, Parent.Name, Parent.PermissionsModifyAllData
FROM ObjectPermissions
WHERE SObjectType='Merchandise__c'
```

