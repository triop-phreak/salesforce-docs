---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50861ecfb68283ed6ff931e2f6c7d28db5f98e2d3bf179e22ccafbb3bd28601b
title: FieldMappingRow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-fieldmappingrow.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fieldmappingrow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4659f41bf79404ab127db04980c06d057f0983261cffb377e3cd8a93044ec406
products:
  - Salesforce Platform
---
# FieldMappingRow

Represents a field in a data service record that maps to a field in an object record in the org.

## Version

Introduced in API version 38.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### FieldMappingId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** FieldMapping
- **Relationship type:** masterdetail
- **Refers to:** [FieldMapping](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fieldmapping.html)

### FieldName

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The set of picklist values includes all the standard and custom object types in your org.

### Operation

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The comparison operation that the data service applies when it compares the value of this FieldMappingRow to the mapped field in the object specified in `SObjectType`. The following values are supported.
- **Possible values:**
  - **Autofill** — Autofill (default)
  - **Overwrite** — Overwrite
- **Default value:** Autofill

### SobjectType

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The standard or custom object in your org that contains the field mapped by this FieldMappingRow. The set of picklist values includes all the standard and custom object types in your org. However, if you specify an object that the data service doesn’t support, the API call returns an error.

