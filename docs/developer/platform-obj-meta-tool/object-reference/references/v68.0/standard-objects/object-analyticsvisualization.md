---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dee808400f0b178a371922b9d5c9ef69b0022ee08c709df5c16b05cb1894927
title: AnalyticsVisualization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-analyticsvisualization.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsvisualization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acd616daf712e0efaa9bac01027d28d6347c187089b917ef85e91d6a0312dc63
products:
  - Salesforce Platform
---
# AnalyticsVisualization

Represents a Tableau Next viusalization.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, you must have Tableau Next enabled in your org and a Tableau Next permission set.

## Fields

### AnalyticsWorkspaceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The ID of the Tableau Next workspace the visualization is associated with.

This field is a relationship field.
- **Relationship name:** AnalyticsWorkspace
- **Relationship type:** relationship
- **Refers to:** [AnalyticsWorkspace](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-analyticsworkspace.html)

### DataSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** DataSource
- **Relationship type:** relationship
- **Refers to:** SemanticModel

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 65.0
- **Description:** The description of the visualization.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The API name of the visualization.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The supported languages for the visualization. There are over 50+ supported language and dialect values.

### LastDraftModifiedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The last modified date for the visualization in draft mode.

### LastPublishedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The last published date for the visualization.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The label for the visualization.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix for the visualization.

### TemplateAssetSourceName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If the visualization was created from a template, this is name of the asset source.

### TemplateSource

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If the visualization was created from a template, this is name of the template.

### Version

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The API version for the visualization.

