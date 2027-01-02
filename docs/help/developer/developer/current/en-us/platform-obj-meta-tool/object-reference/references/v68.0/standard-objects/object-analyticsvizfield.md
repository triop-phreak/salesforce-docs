---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f895983cbf9a2d8bf738e1fbca5e693e957b1da94fba887610b5aff1560acfc4
title: AnalyticsVizField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-analyticsvizfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsvizfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4151d6c5cf8ba39d0c693fb137a262562291a3a7b0dbee636e69cd4e890162b3
products:
  - Salesforce Platform
---
# AnalyticsVizField

Represents a Tableau Next viusalization field.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, you must have Tableau Next enabled in your org and a Tableau Next permission set.

## Fields

### AdHocCalc

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 65.0
- **Description:** An ad-hoc calculation for the visualization field.

### AnalyticsVizVersionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Relationship name:** AnalyticsVizVersion
- **Relationship type:** relationship
- **Refers to:** AnalyticsVizVersion

### DisplayCategory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The display category for the visualization field.
- **Possible values:**
  - **Continuous** — Continuous
  - **Discrete** — Discrete

### FieldKey

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The key for the visualization field.

### Function

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The function for the visualization field.
- **Possible values:**
  - **Avg** — Avg
  - **Count** — Count
  - **CountD** — CountD
  - **DatePartDay** — DatePartDay
  - **DatePartHour** — DatePartHour
  - **DatePartMinute** — DatePartMinute
  - **DatePartMonth** — DatePartMonth
  - **DatePartQuarter** — DatePartQuarter
  - **DatePartSecond** — DatePartSecond
  - **DatePartWeek** — DatePartWeek
  - **DatePartWeekDay** — DatePartWeekDay
  - **DatePartYear** — DatePartYear
  - **DateTruncDay** — DateTruncDay
  - **DateTruncMonth** — DateTruncMonth
  - **DateTruncQuarter** — DateTruncQuarter
  - **DateTruncWeek** — DateTruncWeek
  - **DateTruncYear** — DateTruncYear
  - **FiscalDatePartMonth** — FiscalDatePartMonth
  - **FiscalDatePartQuarter** — FiscalDatePartQuarter
  - **FiscalDatePartWeek** — FiscalDatePartWeek
  - **FiscalDatePartYear** — FiscalDatePartYear
  - **FiscalDateTruncMonth** — FiscalDateTruncMonth
  - **FiscalDateTruncQuarter** — FiscalDateTruncQuarter
  - **FiscalDateTruncWeek** — FiscalDateTruncWeek
  - **FiscalDateTruncYear** — FiscalDateTruncYear
  - **Max** — Max
  - **Mdy** — Mdy
  - **Median** — Median
  - **Min** — Min
  - **My** — My
  - **Stdev** — Stdev
  - **Stdevp** — Stdevp
  - **Sum** — Sum
  - **UserAgg** — UserAgg
  - **Var** — Var
  - **Varp** — Varp

### HierarchyLevel

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### HierarchyName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The hierarchy name for the visualization field.

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The label for the visualization field.

### LatitudeOrY

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### LongitudeOrX

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 67.0

### PositionName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The position name for the visualization field.

### Positional

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0
- **Description:** The positional text for the visualization field.

### Role

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The role for the visualization field.
- **Possible values:**
  - **Dimension** — Dimension
  - **Measure** — Measure

### SemanticFieldApiName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The API for the field in the semantic model.

### SemanticFieldId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** SemanticField
- **Relationship type:** polymorphic
- **Refers to:** SemanticDataObjectField, SemanticCalcDimension, SemanticCalcMeasurement, SemanticDefinition

### SemanticObjectApiName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The API name for object the field belongs to in the semantic model.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The type for the visualization field.
- **Possible values:**
  - **Field** — Field
  - **MapPosition** — MapPosition
  - **MeasureNames** — MeasureNames
  - **MeasureValues** — MeasureValues

### UniqueIndex

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The unique index value for the visualization field.

This field is a calculated field.

### VisualizationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the visualization the field belongs to.

This field is a relationship field.
- **Relationship name:** Visualization
- **Relationship type:** masterdetail
- **Refers to:** [AnalyticsVisualization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsvisualization.html)

