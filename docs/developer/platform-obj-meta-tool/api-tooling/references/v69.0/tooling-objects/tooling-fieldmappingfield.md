---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0881d35a33bc1cf1d78c4f28076746661042f1d944780385227522e778b1bfd
title: FieldMappingField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-fieldmappingfield.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fieldmappingfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fab408bc94ffb8c16c57394eac5f72a694795996e4aa4d668ed06c781b2a208
products:
  - Salesforce Platform
---

# FieldMappingField

Represents a field in an object in the org that maps to a field in a data service.

## Version

Introduced in API version 38.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DataServiceField

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The display name of the field in the data service that maps to this FieldMappingField.

### DataServiceObjectName

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** A data service object that contains the field represented by this FieldMappingField. The set of picklist values includes all the object types defined in the data service. However, if you specify a non-existent object, the API call returns an error.

### FieldMappingRowId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** Foreign key for the object associated with this FieldMappingField object.
- **Relationship name:** FieldMappingRow
- **Relationship type:** masterdetail
- **Refers to:** [FieldMappingRow](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fieldmappingrow.html)

### Priority

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Represents the priority that the data service uses when it updates the field, relative to other update rules that exist for the same field.

