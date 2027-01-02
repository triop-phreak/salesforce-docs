---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0685483f0181d3420a4a5cb55ae5dca46968666207c11744fd311a24887af7ef
title: UserShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-usershare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usershare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4804a57055af1d491c68516d3950c7cceade64c898399525e026723af2c8b291
products:
  - Salesforce Platform
---
# UserShare

Represents a sharing entry on a user record.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Version

Introduced in API version 26.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only standard users or users with the Customize Application permission can access this object.

## Fields

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Read-only. Indicates whether the User has access to log in (`true`) or not (`false`). You can modify a User's active status from the user interface or via the API.
- **Default value:** false

### RowCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Possible values include:
- **Possible values:**
  - **Manual** — Manual — The User or Group has access to the user record because a User with “All” access manually shared the User with them.
  - **Rule** — Rule — The User or Group has access to the user record via a User sharing rule.
  - **GuestRule** — GuestRule — The User or Group has access via a User guest user sharing rule.
  - **LpuImplicit** — LpuImplicit — The User has access to records owned by high-volume Experience Cloud site users via a share group.

### UserAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to the specified user. The specified user is denoted by the `UserId`. This field must be set to an access level that is at least equal to the organization’s default `UserAccessLevel`.

`UserAccessLevel` can be updated only if `RowCause` is set to `Manual Sharing`.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User being shared.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User or Group that has been given access to the User. This field can’t be updated.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object allows you to determine which users and groups can view or edit User records owned by other users.

