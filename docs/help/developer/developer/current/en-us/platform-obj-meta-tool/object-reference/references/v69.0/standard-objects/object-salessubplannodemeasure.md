---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 160e6790d1d6bfad3d96f6868e070b3068da9fe5e621b67da2257be58ea490e9
title: SalesSubPlanNodeMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salessubplannodemeasure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salessubplannodemeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 232b36daac39961dc8715b6f47e72db50427c6e42f2fc9fdf28d380506b698c7
products:
  - Salesforce Platform
---
# SalesSubPlanNodeMeasure

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdjustmentNotes

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update

### AnnualValue

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### MeasureName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Month1

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month10

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month11

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month12

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month2

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month3

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month4

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month5

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month6

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month7

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month8

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Month9

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Sales Sub Plan Node Measure.

### PlanningMeasureDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** PlanningMeasureDefinition
- **Relationship type:** relationship
- **Refers to:** PlanningMeasureDef

### SalesSubPlanNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** SalesSubPlanNode
- **Relationship type:** masterdetail
- **Refers to:** [SalesSubPlanNode](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salessubplannode.html)

