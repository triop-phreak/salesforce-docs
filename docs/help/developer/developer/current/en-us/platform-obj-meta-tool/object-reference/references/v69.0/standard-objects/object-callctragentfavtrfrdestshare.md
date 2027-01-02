---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53d86649199348bbd6b23e9683213f8ce18718c4efb15d0b84c7bfcb70d5afb7
title: CallCtrAgentFavTrfrDestShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-callctragentfavtrfrdestshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callctragentfavtrfrdestshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3d193f50380113b84c73de325b9fe0ba1c9ddd45bfd6e0e5f2e3ea0ba1fa6db
products:
  - Salesforce Platform
---

# CallCtrAgentFavTrfrDestShare

Represents a sharing entry on a favorite transfer destination in the Omni-Channel softphone for voice call transfers.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Possible values:**
  - **Read** — Read Only
  - **Edit** — Read/Write
  - **All** — Owner

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID of the parent object.

This field is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [CallCtrAgentFavTrfrDest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callctragentfavtrfrdest.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.
- **Default value:** Manual

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique ID of the User or Group that has been given access to the favorite transfer destination.

This field is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

