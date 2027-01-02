---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9151a0eaa01a5801899f91334489ef4660d1f4d742da293655aff97cb4cf08bc
title: AssetShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assetshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b356d79dbbb56927d9315bc20c23ca4988349baf4c3f9001f9abe6f5dc1dfba
products:
  - Salesforce Platform
---

# AssetShare

Represents a sharing entry on an Asset.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Version

Introduced in API version 32.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Customer Portal users can’t access this object.

## Fields

### AssetAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to the Asset.

This field must be set to an access level that is higher than the organization’s default access level for cases.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit
  - **All** — All

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Asset associated with this sharing entry. This field can't be updated.

This is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Valid values include:
- **Possible values:**
  - **Manual** — Manual — The User or Group has access because a user with “All” access manually shared the Asset with them.
  - **Owner** — Owner — The User is the owner of the Asset.
  - **Rule** — Rule — The User or Group has access via an Asset sharing rule.
  - **GuestRule** — GuestRule — The User or Group has access via an Asset guest user sharing rule.
  - **LpuImplicit** — LpuImplicit — The User has access to records owned by high-volume Experience Cloud site users via a share group.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User or Group that has been given access to the Asset. This field can't be updated.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object allows you to determine which users and groups can view and edit Asset records owned by other users.

If you attempt to create a new record that matches an existing record, request updates any modified fields and returns the existing record.

