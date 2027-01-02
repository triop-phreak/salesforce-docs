---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c4e857ec6538348d3c4ddbacff13c8504d4bfd4afe7cad7c0a369ae1ba2c9ab
title: ListViewChartInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-listviewchartinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listviewchartinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce4f65aad8014dd0e61945978a88ec9c9ecd1808c98dff0ff9289f2e0988452d
products:
  - Salesforce Platform
---
# ListViewChartInstance

Retrieves metadata for all standard and custom charts for a given entity in context of a given list view.

## Version

Introduced in API version 33.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### AggregateField

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The field that’s used for calculating data on each group. `AggregateField` can’t be the same as `GroupingField`.

### AggregateType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of calculations to run on each group. The supported `AggregateType` values are `Count`, `Sum`, and `Avg`.

### ChartType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of chart to create. The supported chart types are horizontal bar chart, vertical bar chart, and donut chart.

### DataQuery

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** The SOQL query that can be executed to fetch the data for drawing a chart.

### DataQueryWithoutUserFilters

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The SOQL query that can be executed to fetch the data for drawing a chart, without user filters.

Available in API v43.0 and later.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** API name of the chart. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### ExternalId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reserved for future use.

### GroupingField

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The field that’s used to divide the data into collections. The field has to be supported by SOQL `GROUP BY` functionality. `GroupingField` can’t be the same as `AggregateField`.

### IsDeletable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates if the chart can be deleted.

### IsEditable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates if the chart can be edited. Standard charts are not editable.

### IsLastViewed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates if a chart is the last viewed by a user.

### Label

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The display name of the chart.

### ListViewChartId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the chart created by a user. For standard charts, this is null.

This is a relationship field.
- **Relationship name:** ListViewChart
- **Relationship type:** relationship
- **Refers to:** [ListViewChart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listviewchart.html)

### ListViewContextId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the list view in context of which the chart is generated. Required to query `ListViewChartInstance`.

This is a relationship field.
- **Relationship name:** ListViewContext
- **Relationship type:** relationship
- **Refers to:** [ListView](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listview.html)

### SourceEntity

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** API name of the entity to which the chart is related. Required to query` ListViewChartInstance`.

## Usage

- **Example 1. Retrieve all custom and standard charts for Account entity for All Accounts list view**: ```
SELECT AggregateField, AggregateType, ChartType, DataQuery, DeveloperName, ExternalId, GroupingField, Id, IsDeletable, IsEditable, IsLastViewed, Label, ListViewChartId, ListViewContextId, SourceEntity FROM ListViewChartInstance WHERE SourceEntity=’Account’ and ListViewContextId=’00BR0000000U8Hr’
```
- **Example 2. Retrieve metadata for a specific custom chart by ID for Account entity and All Accounts list view**: ```
SELECT AggregateField, AggregateType, ChartType, DataQuery, DeveloperName, ExternalId, GroupingField, Id, IsDeletable, IsEditable, IsLastViewed, Label, ListViewChartId, ListViewContextId, SourceEntity FROM ListViewChartInstance WHERE SourceEntity=’Account’ and ListViewContextID=’00BR0000000U8Hr’ and ListViewChartId=’0DdR00000004CBxKAM’
```
- **Example 3. Retrieve metadata for a specific standard chart by its developer name for Account entity and All Accounts list view**: ```
SELECT AggregateField, AggregateType, ChartType, DataQuery, DeveloperName, ExternalId, GroupingField, Id, IsDeletable, IsEditable, IsLastViewed, Label, ListViewChartId, ListViewContextId, SourceEntity FROM ListViewChartInstance WHERE SourceEntity=’Account’ and ListViewContextID=’00BR0000000U8Hr’ and DeveloperName=’AccountsByIndustry’
```

