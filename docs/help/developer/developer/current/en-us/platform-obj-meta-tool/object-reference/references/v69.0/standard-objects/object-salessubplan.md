---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34151a85c9ce0edd13166463d17276cb0fc119289d8176173c4147af19f650a6
title: SalesSubPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salessubplan.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salessubplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87e5381f98668902269abcaaf84e8013fe0966291dccadf5ed82ba7b13a64ac2
products:
  - Salesforce Platform
---
# SalesSubPlan

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update

### IntegratedPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** IntegratedPlan
- **Relationship type:** relationship
- **Refers to:** IntegratedPlan

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Sales Sub Plan.

### RootSalesPlanNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** RootSalesPlanNode
- **Relationship type:** relationship
- **Refers to:** SalesPlanNode

### SalesPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** SalesPlan
- **Relationship type:** masterdetail
- **Refers to:** [SalesPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplan.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

