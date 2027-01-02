---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a855c9b7c6ecbc73447d6880c60f32fb4ef7821993e509b5d2743f124735f61f
title: RecordType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-recordtype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-recordtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32c623cc37e6d640a63b3a455dee6db3db04cb77fe22cb8e7d86cc7f010c2847
products:
  - Salesforce Platform
---
# RecordType

Represents a custom record type.

**note:** Turn on source tracking in your sandboxes in order for the picklist values to appear correctly in the `Metadata.picklistValues` field when you query `RecordType`. Without source tracking, custom field picklist values can be omitted. You can also use the Metadata API request with object and field inputs to fetch the picklist values of a record type.

## Version

Introduced in API version 32.0.

## Supported SOAP API Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Supported REST API Methods

`GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### BusinessProcessId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of an associated BusinessProcess.
- **Relationship name:** BusinessProcessId
- **Relationship type:** relationship
- **Refers to:** [BusinessProcess](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-businessprocess.html)

### Description

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The record type description, limited to 255 characters.

### EntityDefinitionId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 32.0
- **Description:** The ID of the entity containing the record.

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 32.0
- **Description:** The full name of the associated metadata object in Metadata API.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### IsActive

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 33.0
- **Description:** Indicates whether this record is active (`true`) or not (`false`). Only active record types can be applied to records.
- **Default value:** false

### IsPersonType

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 42.0
- **Default value:** false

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

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 32.0
- **Description:** Record metadata.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The record type name.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 14.0
- **Description:** A unique string to distinguish this type from any others.

### SobjectType

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of standard object that this record type is derived from.

