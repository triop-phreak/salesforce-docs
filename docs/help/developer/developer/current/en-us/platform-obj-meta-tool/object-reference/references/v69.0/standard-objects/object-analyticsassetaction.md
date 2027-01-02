---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36764687228fbd850d0c1e29b271aa56d6eae087db06a60370f6f2ef0cf1becd
title: AnalyticsAssetAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-analyticsassetaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsassetaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 736bdd77612003da530e48bd5c8ac6b028d5157350b37bc22a3ac688bdd60e3b
products:
  - Salesforce Platform
---

# AnalyticsAssetAction

Represents a Tableau Next asset action.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To access this object, you must have Tableau Next enabled in your org and a Tableau Next permission set.

## Fields

### ActionType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of asset action.
- **Possible values:**
  - **filter** — filter
  - **flow** — flow
  - **navigate** — navigate
  - **parameter** — parameter
  - **recordaction** — recordaction

### AnalyticsAssetVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0
- **Relationship name:** AnalyticsAssetVersion
- **Relationship type:** relationship
- **Refers to:** AnalyticsVizVersion

### AssetId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the asset the action is associated with.

This field is a polymorphic relationship field.
- **Relationship name:** Asset
- **Relationship type:** masterdetail
- **Refers to:** [AnalyticsDashboardWidget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsdashboardwidget.html), [AnalyticsVisualization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsvisualization.html)

### EventType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The widget event type that triggers the action.
- **Possible values:**
  - **click** — click
  - **select** — select

### Version

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The version of the asset action.

