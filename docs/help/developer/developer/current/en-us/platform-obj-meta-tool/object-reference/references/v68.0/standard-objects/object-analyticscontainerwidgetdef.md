---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ffd64e58a1a20f81eedab46ab5dc29ae51db4a24137d71422ec2f351a18f49c6
title: AnalyticsContainerWidgetDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-analyticscontainerwidgetdef.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticscontainerwidgetdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a74cebd2d5ad5b2ccbcaad5a08db699b86f6eec7b6ad2d7658fe0b8ff0779526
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

