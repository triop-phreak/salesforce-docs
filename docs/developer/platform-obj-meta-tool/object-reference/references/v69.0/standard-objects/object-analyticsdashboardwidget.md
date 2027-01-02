---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07f5f174fd076c9dd144174e554ad987b517bfdf77d6fd7ea4795af0fea40009
title: AnalyticsDashboardWidget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-analyticsdashboardwidget.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsdashboardwidget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8180d7a1a49e06303a1ccf005e2e679391d004dd11aafcedb9e52a32c6c3595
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

