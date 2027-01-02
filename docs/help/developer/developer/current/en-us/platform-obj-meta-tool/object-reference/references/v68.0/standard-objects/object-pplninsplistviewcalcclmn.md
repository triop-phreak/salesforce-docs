---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b3d74ecee69ed21b14bf4592b6705015cbca5941188490b77a86a610b0a68a1
title: PplnInspListViewCalcClmn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-pplninsplistviewcalcclmn.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pplninsplistviewcalcclmn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4d6d055e091871a46031ac1d7c5ea1c99bdda30ac6ec687c57311c4af8e7b15
products:
  - Salesforce Platform
---
# PplnInspListViewCalcClmn

Represents a column configuration for a pipeline inspection list view. Determines which calculated columns appear in a pipeline or intelligence view and their display order.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ColumnName

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The type of calculated column to display in the pipeline or intelligence view.
- **Possible values:**
  - **ActivityHeatmap** — ActivityHeatmap — Activity metrics for the record.
  - **AgentActivity** — AgentActivity — Agentforce activity associated with the record.
  - **Contacts** — Contacts — Contacts associated with the record.
  - **CriticalInsights** — CriticalInsights — Alerts and critical insights for the record.
  - **NextOpportunityDate** — NextOpportunityDate — Next close date for an associated opportunity.
  - **OpenOpportunityValue** — OpenOpportunityValue — Total value of open opportunities associated with the record.
  - **SalesMethodology** — SalesMethodology — Sales methodology progress for the record.

### ColumnWidth

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The width of the column in pixels. If null, the default column width is used.

### PipelineInspectionListViewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 66.0
- **Description:** The ID of the pipeline inspection list view that this calculated column belongs to.

This is a relationship field.
- **Relationship name:** PipelineInspectionListView
- **Relationship type:** masterdetail
- **Refers to:** [PipelineInspectionListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pipelineinspectionlistview.html)

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The position of the calculated column in the list view. Determines the display order of columns from left to right.

## Usage

Use this object to configure which calculated columns appear in a pipeline inspection list view and in what order. Each record represents one column in a specific view. Query this object to retrieve the column configuration for a given PipelineInspectionListView record.

