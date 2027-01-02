---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c7e24acf1801544780adfba9a94567648427a8c28c31f4c4fefdbac7057d77c
title: IndexField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-indexfield.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-indexfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb21cddb7c81725cd332d6abc85ca306b6d8002fa5b516fb09b9fd555cef0880
products:
  - Salesforce Platform
---

# IndexField

Represents the fields in the index of a custom big object.

## Version

Introduced in API version 41.0.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET`, `HEAD`, `Query`

## Limitations

SOQL Limitations

SOSL Limitations

## Fields

### FieldId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** ID of the custom field definition.
- **Relationship name:** Field
- **Relationship type:** relationship

### IndexId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** ID of the custom index.
- **Relationship name:** Index
- **Relationship type:** relationship
- **Refers to:** [Index](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-index.html)

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### Ordinal

- **Type:** int
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The field’s position in the index. Used to determine the order of the fields in the index.

### SortDirection

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The sort direction of the field in the index. Valid values are `ASC` for ascending order and `DESC` for descending order.
- **Possible values:**
  - **ASC** — Ascending
  - **DESC** — Descending

