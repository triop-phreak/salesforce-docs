---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 253b8c2762d4c68589f874e6d975c3562534806797a59a93e38b5c79ddf7476a
title: PipelineInspectionSumField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-pipelineinspectionsumfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pipelineinspectionsumfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b28253d929ec4cb29ac490370c684b315d6bb55daca349ed487bd01602760ab1
products:
  - Salesforce Platform
---
# PipelineInspectionSumField

Use this object to learn which field from the opportunity object is used to aggregate Pipeline Inspection metrics on a pipeline view.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To use PipelineInspectionSumField, enable Pipeline Inspection. Users with a Pipeline Inspection user permission, the Customize Application permission or the Modify All Data permission can access this object. To create and modify records, users must have either the Customize Application permission or the Modify All Data permission.

## Fields

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The combined language and locale ISO code, which controls the language of the Pipeline Inspection Summary Field.

### SobjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The object that stores the summary fields.
- **Possible values:**
  - **Opportunity** — Opportunity

### SummaryField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The field used to summarize Pipeline Inspection metrics. Possible values are standard field names or custom field IDs for custom currency and number fields.

- custom_field_ID
- **Possible values:**
  - **Amount** — Amount
  - **ExpectedRevenue** — ExpectedRevenue
  - **TotalOpportunityQuantity** — TotalOpportunityQuantity

