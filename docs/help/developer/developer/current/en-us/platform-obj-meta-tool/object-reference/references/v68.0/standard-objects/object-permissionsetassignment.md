---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e840dcb8f3e3b9354d71b38ee509746336490613c3efcab33b70c258b2a206b
title: PermissionSetAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-permissionsetassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d75f564d99e7eda30350e2ea36ae3229a5935a453077f57548b4efec33b3231
products:
  - Salesforce Platform
---
# PermissionSetAssignment

Represents a user’s assignment to a permission set or permission set group.

## Version

Introduced in API version 22.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- As of Summer ’20 and later, only users who have one of these permissions can access this object:

- View Setup and Configuration
- Assign Permission Sets
- Manage User

## Fields

### AssigneeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the user that is assigned the permission set indicated in `PermissionSetId` or the permission set group indicated in `PermissionSetGroupId`.

This is a relationship field.
- **Relationship name:** Assignee
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ExpirationDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The date that the assignment of the permission set or permission set group expires for the specified user.

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 52.0
- **Description:** Indicates whether the assignment is active (`true`) or not (`false`). Defaults to `false`.
- **Default value:** false

### IsRevoked

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 57.0
- **Description:** Indicates whether the assignment was revoked (`true`) or not (`false`). Defaults to `false`. This field is available only if user access policies are enabled.
- **Default value:** false

### LastCreatedByChangeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The ID of the user access change record related to this permission set or permission set group assignment. This field is available only if user access policies are enabled.

This field is a relationship field.
- **Relationship name:** LastCreatedByChange
- **Relationship type:** relationship
- **Refers to:** [UserAccessChange](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useraccesschange.html)

### LastDeletedByChangeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The ID of the user access change record related to this permission set or permission set group assignment being revoked. This field is available only if user access policies are enabled.

This field is a relationship field.
- **Relationship name:** LastDeletedByChange
- **Relationship type:** relationship
- **Refers to:** [UserAccessChange](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-useraccesschange.html)

### PermissionSetGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0
- **Description:** The ID of the permission set group assigned to the user specified in `AssigneeId`.

This is a relationship field.
- **Relationship name:** PermissionSetGroup
- **Relationship type:** relationship
- **Refers to:** [PermissionSetGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionsetgroup.html)

### PermissionSetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the permission set assigned to the user specified in `AssigneeId`.

This is a relationship field.
- **Relationship name:** PermissionSet
- **Relationship type:** relationship
- **Refers to:** [PermissionSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionset.html)

## Usage

- **Finding Permission Set Assignments**: Use the PermissionSetAssignment object to query permission set assignments to find out which permission sets are assigned to which users. Because each user can be assigned to many permission sets and each permission set can be assigned to many users, each PermissionSetAssignment ID represents the association of a single user and single permission set.

  For example, to search for all permission sets assigned to a particular user:

  ```
  SELECT Id, PermissionSetId
  FROM PermissionSetAssignment
  WHERE AssigneeId = '005600000017cKt'
  ```

  To search for all users assigned to a particular permission set:

  ```
  SELECT Id, AssigneeId
  FROM PermissionSetAssignment
  WHERE PermissionSetId = '0PS30000000000e'
  ```

  You can also create a new permission set assignment, or use delete to remove a permission set that's assigned to a user. To update an assignment, delete an existing assignment and insert a new one.
- **User Licenses**: When assigning a permission set, if the PermissionSet has a `UserLicenseId`, its `UserLicenseId` and the Profile `UserLicenseId` must match. To determine a user's license assignment, query the user's profile and then query the profile's license.

  For example, to find a user's profile ID:

  ```
  SELECT Id, ProfileId
  FROM User
  WHERE Id = '005D0000001GMAT'
  ```

  To find a permission set's `UserLicenseId`:

  ```
  SELECT Id, LicenseId
  FROM PermissionSet
  WHERE Id = '0PS30000000000e'
  ```

  If the IDs match, the assignment succeeds.

  To find all the permission sets with no license that are assigned to any user:

  ```
  SELECT Id, Assignee.Name, PermissionSet.Name
  FROM PermissionSetAssignment
  WHERE PermissionSet.LicenseId = null
  ```
- **Revoked Assignments from User Access Policies**: After you revoke a permission set or permission set group assignment via a user access policy, the `IsRevoked` field is updated to `true`. The PermissionSetAssignment record isn’t deleted. If the permission set or permission set group is assigned to the user again, the `IsRevoked` field is then updated to `false`.

  To find permission set or permission set group assignments that were revoked:

  ```
  SELECT Id, ExpirationDate, Assignee.Name, PermissionSet.Name
  FROM PermissionSetAssignment
  WHERE IsRevoked=true ALL ROWS
  ```

