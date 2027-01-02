---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 105b0e3b2d5e4a72e7a61875db4617159649ffb97efcbe06a41256da5a676c5e
title: AnalyticsDashboardWidget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-analyticsdashboardwidget.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsdashboardwidget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2ab544cb76a5b230a58043056ced9446d36dc078caf1fbc9aa129ce56273827
products:
  - Salesforce Platform
---
# AnalyticsDashboardWidget

Represents a Tableau Next dashboard widget.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object, you must have Tableau Next enabled in your org and a Tableau Next permission set.

## Fields

### AnalyticsDashboardId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Tableau Next dashboard the widget is associated with.

This field is a relationship field.
- **Relationship name:** AnalyticsDashboard
- **Relationship type:** masterdetail
- **Refers to:** [AnalyticsDashboard](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsdashboard.html)

### AnalyticsDashboardVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Relationship name:** AnalyticsDashboardVersion
- **Relationship type:** relationship
- **Refers to:** AnalyticsDashboardVersion

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the widget.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of widget.
- **Possible values:**
  - **button** — button
  - **container** — container
  - **extension** — extension
  - **filter** — filter
  - **image** — image
  - **metric** — metric
  - **parameter** — parameter
  - **summary** — summary
  - **text** — text
  - **visualization** — visualization

### WidgetName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API name of the widget.

