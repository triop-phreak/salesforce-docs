---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bacbd244a62c120ca542761969d3777c1ccb2f6ad461e1f065a161aae05332ef
title: PipelineInspMetricConfigLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-pipelineinspmetricconfiglocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pipelineinspmetricconfiglocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbe1dca7f4e32f9e752c85ba3afba273b318970038ae67d8f1ddb1aa6ea320b5
products:
  - Salesforce Platform
---

# PipelineInspMetricConfigLocalization

Represents the translated label of a Pipeline Inspection metric.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Language

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The language of the Pipeline Inspection metric.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix of the Pipeline Inspection metric language.

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related Pipeline Inspection metric.

This field is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [PipelineInspMetricConfig](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pipelineinspmetricconfig.html)

### Value

- **Type:** textarea
- **Properties:** Create, Filter, Sort, Update
- **Description:** The value of the Pipeline Inspection metric.

