---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac8a6976a2964ed804cd8bbf3172bcc9d1969f2525c8a09d882d3f8843a0d609
title: UserDefinedLabel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userdefinedlabel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdefinedlabel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08b786c13edc9116762d17c8d3ad04bdb2c28d7b9ab7607b9aa0f8b4b1df41ee
products:
  - Salesforce Platform
---
# UserDefinedLabel

Represents a label created by a user to help organize, track, and find records.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Color

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Hexadecimal value of the color used to help organize the UserDefinedLabel records.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the UserDefinedLabel record.

### TotalAssignments

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** Calculated field. Number of related UserDefinedLabelAssignment records.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Type of user-defined label.
- **Possible values:**
  - **Starred** — Starred
  - **Tag** — Tag
  - **User** — User

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UserDefinedLabelOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [UserDefinedLabelShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

