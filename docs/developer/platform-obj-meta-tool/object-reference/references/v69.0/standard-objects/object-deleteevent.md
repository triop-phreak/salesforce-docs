---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5d8f5f049ce5f45780a34dd6bd64ac397eca631f1ed214ce44101692aa8c55f
title: DeleteEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-deleteevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-deleteevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2f84d68b9d3f26ce3bd924c77b378ec50ba4e8835ccb98f0cb97d9e9204dee9
products:
  - Salesforce Platform
---

# DeleteEvent

Represents a record that has been soft deleted.

DeleteEvent is a read-only object. You can't create, update, or delete it directly. To create a DeleteEvent record, soft delete a record of another type, like an Account. To remove a DeleteEvent record, use the [emptyRecycleBin()](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_emptyrecyclebin.htm) API or hard delete the corresponding `Record`.

## Version

Introduced in API version 48.0.

Search on this object was available in API version 48.0, then removed in API version 50.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### DeletedById

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user who deleted the record.

This is a relationship field.
- **Relationship name:** DeletedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### DeletedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the record was deleted.

### Record

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the record that was deleted.

### RecordName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the record that was deleted.

### SobjectName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of record that was deleted, for example, Account.

