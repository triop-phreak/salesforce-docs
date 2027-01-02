---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97bfb9bc6acd5edb772bf4942e63f834b2f2518d14dc3a5abfe7697b336d781c
title: PermissionUpdateEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-permissionupdateeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-permissionupdateeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a94f0fa02a99684c56a1c2e32dd65ad76a0003e0ef0927f0d010ce547792b23c
products:
  - Salesforce Platform
---
# PermissionUpdateEventLog

Permission update events represent changes to object, field, and user permissions and setup entity access that occur in profiles and permission sets. The event type also tracks if you clone profiles or change whether session activation is required in permission sets or permission set groups.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### Context

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The context for what is happening for this update.

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A description of the update that occurred in the profile, permission set, or permission set group.

### FeatureIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the feature, such as a profile, permission set, or permission set group, that was updated.

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.

### PermissionType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of permission, such as user, object, or field, or setup entity access, such as tab settings or Apex class access, that was updated.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

### UpdateType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** For object permissions, user permissions, and setup entity access, the type of update that occurred. For example, a permission was updated or deleted. For other changes in profiles, permission sets, or permission set groups, this information is tracked in the DESCRIPTION field.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who made the permission update.

