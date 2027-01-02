---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efe98f8fcfefcdc2c2d111273232f132e7e7a87a7c09414d0b347f29d9f7011f
title: ShapeRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shaperepresentation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shaperepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efdaf4b0c4330343d575d47bd522fb0f1a2d6fd52799daa02f575b71401eb2cd
products:
  - Salesforce Platform
---
# ShapeRepresentation

Contains information about the shape of an org. The shape of an org includes licenses and limits information. You can easily create scratch orgs based on a source org’s shape.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A free-form text field for you to enter a description of this org shape. This field has a maximum length of 255 characters.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The alias for the org shape.

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Status of this org shape. You can use an org shape when it’s Active. This field is read-only.
- **Possible values:**
  - **Active** — Active
  - **Error** — Error
  - **InProgress** — InProgress
  - **Inactive** — Inactive
  - **New** — New

