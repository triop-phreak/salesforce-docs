---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e95f16a2bf63d22f3f3a2c1b4fdfd20a38e0e5a28b090a0d791904a37af26d4a
title: SalesPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesplan.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2b8024441410b0c05f410bbc011907f1e1172c5e92b96c8366f5005a829f9eb
products:
  - Salesforce Platform
---
# SalesPlan

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update

### DueDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### FiscalYearStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Sales Plan.

### PlanConfig

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### ProductConfig

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### RampConfig

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### RecordDataSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** RecordDataSource
- **Relationship type:** relationship
- **Refers to:** [SalesPlanDataSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplandatasource.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### UserDataSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** UserDataSource
- **Relationship type:** relationship
- **Refers to:** [SalesPlanDataSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplandatasource.html)

