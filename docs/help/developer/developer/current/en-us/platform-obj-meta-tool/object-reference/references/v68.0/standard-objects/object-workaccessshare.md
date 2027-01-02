---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d175d509db60c03f19091859b25c90c43c18f96cf7ffe14cd39d09a9b0a4c734
title: WorkAccessShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workaccessshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workaccessshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a0d3700457237d504115469d1a01cb11de33a942b99c27806bcc6429f98cd65
products:
  - Salesforce Platform
---

# WorkAccessShare

Used to control Givers of WorkBadgeDefinition records.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Additional Considerations and Related Objects

Related to [WorkAccess Object](https://docs.google.com/a/salesforce.com/document/d/11IkXSCNKBD_04YlyOPvWS94iyVeQ7zN98M03LdcW4eM/edit#bookmark=id.7idtv3rbjtcr). WorkAccess is the parent of WorkAccessShare.

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** CRUD Access Level (picklist values: Read Only, Read/Write, Owner).
- **Possible values:**
  - **Read** — Read Only
  - **Edit** — Read/Write
  - **All** — Owner

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID for WorkAccess record.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [WorkAccess](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workaccess.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Values can include:
- **Default value:** Manual

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** User or Group ID for WorkAccess.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

