---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33ac37a0d6e59de5f96084322f6f3bf38ea1efdf1f470ab2a429b6f073e7dc11
title: FieldMappingAddlCnfgItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-fieldmappingaddlcnfgitem.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-fieldmappingaddlcnfgitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e945dedccbac53936b58fa5570c3897f12ad44276a05d7f5396de49e0820ee5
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

