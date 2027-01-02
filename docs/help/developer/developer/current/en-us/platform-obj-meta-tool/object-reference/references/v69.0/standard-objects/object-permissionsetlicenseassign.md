---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15433fa029fbd51b63bf5ac8579665c567affcc0bb8145b374f7fecf1025a851
title: PermissionSetLicenseAssign
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-permissionsetlicenseassign.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetlicenseassign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77b3717bee0a908d868ae0ccea32e1afb4328a0c1a36d194b037016c7fa7c937
products:
  - Salesforce Platform
---
# PermissionSetLicenseAssign

Represents the association between a User and a PermissionSetLicense.

## Version

Introduced in API version 29.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- As of Summer ’20 and later, only users who have one of these permissions can access this object:

- View Setup and Configuration
- Assign Permission Sets

## Fields

### AssigneeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User to assign the permission set license specified in `PermissionSetLicenseId`.

This is a relationship field.
- **Relationship name:** Assignee
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### IsRevoked

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Reserved for internal use.

### LastCreatedByChangeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** ID of the user access change record related to this permission set license assignment. This field is available only if user access policies are enabled.

This field is a relationship field.
- **Relationship name:** LastCreatedByChange
- **Relationship type:** relationship
- **Refers to:** [UserAccessChange](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useraccesschange.html)

### LastDeletedByChangeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** ID of the user access change record related to this permission set license assignment being revoked. This field is available only if user access policies are enabled.

This field is a relationship field.
- **Relationship name:** LastDeletedByChange
- **Relationship type:** relationship
- **Refers to:** [UserAccessChange](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useraccesschange.html)

### PermissionSetLicenseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the permission set license the user is assigned to.

This is a relationship field.
- **Relationship name:** PermissionSetLicense
- **Relationship type:** relationship
- **Refers to:** [PermissionSetLicense](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetlicense.html)

## Usage

Use the PermissionSetLicenseAssign object for querying permission set license assignments to find out which permission set licenses are assigned to which users. Because each user can be assigned to many permission set licenses, each PermissionSetLicenseAssign ID represents the association of a single user and single permission set license.

For example, to search for all of the permission sets assigned to a particular user:

```
SELECT Id, PermissionSetLicenseId
FROM PermissionSetLicenseAssign
WHERE AssigneeId = '005D0000001RFek'
```

To search for all users assigned to a particular permission set license:

```
SELECT AssigneeId 
FROM PermissionSetLicenseAssign
WHERE PermissionSetLicenseId = '0PLD000000003mwOAA'
```

You can also create a new permission set license assignment, or use delete to remove a permission set license that’s been assigned to a user. To update an assignment, delete an existing assignment and insert a new one.

