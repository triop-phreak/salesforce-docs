---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b53dc1faa2f64366894c8c5aa47784125ef534d8a6674fa0f070e82cfb49ef7f
title: AnalyticsDashboard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-analyticsdashboard.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsdashboard.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e87fa8e7b77c4291df1e94791b053a826a5670fff3e2127ac47ff7246e251e06
products:
  - Salesforce Platform
---

# AnalyticsDashboard

Represents a Tableau Next dashboard.

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- To access this object, you must have Tableau Next enabled in your org and a Tableau Next permission set.

## Fields

### AnalyticsWorkspaceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 63.0
- **Description:** The ID of the Tableau Next workspace the dashboard is associated with.

This field is a relationship field.
- **Relationship name:** AnalyticsWorkspace
- **Relationship type:** relationship
- **Refers to:** [AnalyticsWorkspace](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsworkspace.html)

### BackgroundSourceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Relationship name:** BackgroundSource
- **Relationship type:** relationship
- **Refers to:** [ContentAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentasset.html)

### CustomConfig

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 66.0

### Description

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The description of the dashboard.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The API name of the dashboard.

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The supported languages for the visualization. There are over 50+ supported language and dialect values.

### LastDraftModifiedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The last modified date for the dashboard in draft mode.

### LastPublishedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0
- **Description:** The last published date for the dashboard.

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The label for the dashboard.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix for the dashboard.

### Style

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The widget style for the dashboard, represented as a JSON string. For example,

```
{"widgetStyle":{"backgroundColor":"#ffffff","borderEdges":[],"borderColor":"#cccccc","borderWidth":1,"borderRadius":0}}
```

### TemplateAssetSourceName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the dashboard was created from a template, this is name of the asset source.

### TemplateSource

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** If the dashboard was created from a template, this is name of the template.

### Version

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The API version for the dashboard.

