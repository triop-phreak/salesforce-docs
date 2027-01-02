---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6fc153c931a2bc872f11a568bcc313d8db56a90eea1ffc0f97f71e9b572dc27
title: AnalyticsContainerWidgetDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-analyticscontainerwidgetdef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticscontainerwidgetdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d47ed6874e288f6b14142084ba35440c7b121e6a3f2986a612b84eba6ff0edd3
products:
  - Salesforce Platform
---

# AnalyticsContainerWidgetDef

Represents a Tableau Next dashboard container widget definition.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object, you must have Tableau Next enabled in your org and a Tableau Next permission set.

## Fields

### AnalyticsDashboardWidgetId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the dashboard widget.

This field is a relationship field.
- **Relationship name:** AnalyticsDashboardWidget
- **Relationship type:** masterdetail
- **Refers to:** [AnalyticsDashboardWidget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsdashboardwidget.html)

### BackgroundSourceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The ID of the background source for the container.

This field is a relationship field.
- **Relationship name:** BackgroundSource
- **Relationship type:** relationship
- **Refers to:** [ContentAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentasset.html)

