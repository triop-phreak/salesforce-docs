---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e198d5533b12ada383e228b4a21302095207d59ca58ee9f9617da436dadc9cf5
title: SalesSubPlanNodeMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salessubplannodemeasure.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salessubplannodemeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff9a798e82eb18ee3689e97dcd642faeb72fc9c7f30edb4ac4c6f81b17c72536
products:
  - Salesforce Platform
---
# SalesSubPlanNodeMeasure

Represents a measure associated with a node in a sales sub-plan, storing monthly values across twelve months along with an annual value, adjustment notes, and a reference to a planning measure definition for a given sales sub-plan node.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Sales Planning must be enabled for the org.
- Sales Planning: Pilot access must be enabled for the org.

## Fields

### AdjustmentNotes

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Free-text notes explaining any manual adjustments made to the measure values on this sales sub-plan node.

### AnnualValue

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Aggregate measure value for the full planning year, typically representing the sum or rollup of the monthly values.

### MeasureName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Display name of the planning measure associated with this record.

### Month1

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the first month of the planning period.

### Month10

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the tenth month of the planning period.

### Month11

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the eleventh month of the planning period.

### Month12

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the twelfth month of the planning period.

### Month2

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the second month of the planning period.

### Month3

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the third month of the planning period.

### Month4

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the fourth month of the planning period.

### Month5

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the fifth month of the planning period.

### Month6

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the sixth month of the planning period.

### Month7

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the seventh month of the planning period.

### Month8

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the eighth month of the planning period.

### Month9

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Planned measure value for the ninth month of the planning period.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the Sales Sub Plan Node Measure.

### PlanningMeasureDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the PlanningMeasureDef record that defines the type and configuration of the measure being tracked. This is a relationship field.
- **Relationship name:** PlanningMeasureDefinition
- **Relationship type:** relationship
- **Refers to:** PlanningMeasureDef

### SalesSubPlanNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the parent SalesSubPlanNode record to which this measure belongs. This is a relationship field.
- **Relationship name:** SalesSubPlanNode
- **Relationship type:** masterdetail
- **Refers to:** [SalesSubPlanNode](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salessubplannode.html)

