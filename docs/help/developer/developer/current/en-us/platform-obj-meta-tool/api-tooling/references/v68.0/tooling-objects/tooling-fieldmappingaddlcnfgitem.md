---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30ba06df571d21501d8c5c1a10e9a0eb1681c30c89241c839743043ddc919395
title: FieldMappingAddlCnfgItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-fieldmappingaddlcnfgitem.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fieldmappingaddlcnfgitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14a4973b26f6c6196d837aefbc4aa98b6a25168d0018457f105e96775cc908f2
products:
  - Salesforce Platform
---
# FieldMappingAddlCnfgItem

## Version

Introduced in API version 67.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DestinationFieldName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update

### DestinationObjectType

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Possible values:**
  - **Incident** — Incident
  - **Problem** — Problem
  - **ChangeRequest** — Change Request
  - **Case** — Case

### FieldMappingConfigId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** FieldMappingConfig
- **Relationship type:** masterdetail
- **Refers to:** FieldMappingConfig

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package.
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

