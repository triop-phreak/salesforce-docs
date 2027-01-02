---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5da4357649e3468e581bf10e1d1d3d29954125c3b1e8b2d3ee6e83e925282383
title: SalesPlanNodeType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesplannodetype.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplannodetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7326e3d05967e67376ed049234d3554cdee9ed4ba9312ad969e7bd311a4197b8
products:
  - Salesforce Platform
---
# SalesPlanNodeType

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalConfiguration

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort

### DefaultTarget

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update

### DoesAllowChildren

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### IsQuotaBearing

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** true

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Sales Plan Node Type.

### SalesPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** SalesPlan
- **Relationship type:** masterdetail
- **Refers to:** [SalesPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplan.html)

### SubType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

