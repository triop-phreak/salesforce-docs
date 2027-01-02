---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27bc3aea8f5a0c85cdd6f3dcdbb7b154f71dd8e7a91f96fc0af1a907c580c019
title: LiveAgentSessionShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-liveagentsessionshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-liveagentsessionshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2455d44ee819dd97ad4f2d73ac74717c845da52a1918a38e7889164f0abcb24
products:
  - Salesforce Platform
---

# LiveAgentSessionShare

This object is automatically created for each Chat session and stores information about the session.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

**note:** Standard fields for the LiveAgentSession object can only be modified if your administrator has given you editing permissions for these records.

## Version

Introduced in API version 28.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to the LiveAgentSession.

This value must be set to an access level that is higher than the organization’s default access level for chat transcripts.
- **Possible values:**
  - **Read** — Read Only
  - **Edit** — Read/Write
  - **All** — Owner

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the parent object, if any.
- **Relationship name:** Parent
- **Relationship type:** relationship

### RowCause

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Values can include:
- **Default value:** Manual

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user or group that has been given access to the LiveAgentSession.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object lets you determine which users and groups can view and edit LiveAgentSession records owned by other users.

If you attempt to create a new record that matches an existing record, the `create()` call updates any modified fields and returns the existing record.

