---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0a0a8b4241b83814fccfbdf5ef002540b5b61e07f08c9b54c58fec3635b216d
title: LeadShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-leadshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-leadshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1300f14b3857490cfe626778246cb2755c9a461f254c05611b0701287faf9fab
products:
  - Salesforce Platform
---
# LeadShare

Represents a sharing entry on a Lead.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Version

Introduced in API version 3.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only users with access to the Lead object can access this object.

## Fields

### LeadAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to the Lead.

This field must be set to an access level that is higher than the organization’s default access level for leads.
- **Possible values:**
  - **Read** — Read
  - **Edit** — Edit
  - **All** — All

### LeadId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Lead associated with this sharing entry. This field can’t be updated.

This is a relationship field.
- **Relationship name:** Lead
- **Relationship type:** relationship
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Values include:
- **Possible values:**
  - **Manual** — Manual — The User or Group has access because a user with “All” access manually shared the Lead with them.
  - **Owner** — Owner — The User is the owner of the Lead.
  - **Rule** — Rule — The User or Group has access via a Lead sharing rule.
  - **GuestRule** — GuestRule — The User or Group has access via a Lead guest user sharing rule.
  - **LpuImplicit** — LpuImplicit — The User has access to records owned by high-volume Experience Cloud site users via a share group.
  - **ARImplicit** — ARImplicit — The User, who belongs to a partner or customer account, has access to the Lead via an account relationship data sharing rule.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User or Group that has been given access to the Lead. This field can’t be updated.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object allows you to determine which users and groups can view or edit leads owned by other users.

If you attempt to create a record that matches an existing record, the existing record is returned.

