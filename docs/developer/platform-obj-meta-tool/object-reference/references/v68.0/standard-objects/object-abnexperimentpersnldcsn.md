---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e52918577d5a94f51c48f36f895d7927933feeb1b3a3290f64b91fdf5e0a2bd
title: AbnExperimentPersnlDcsn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-abnexperimentpersnldcsn.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperimentpersnldcsn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7da889dd05b06c443dd853f1794623a804ed28cc19e4810db6d0945a09bc246
products:
  - Salesforce Platform
---
# AbnExperimentPersnlDcsn

## Version

Introduced in API version 68.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### AbnExperimentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AbnExperiment
- **Relationship type:** masterdetail
- **Refers to:** [AbnExperiment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperiment.html)

### AbnExperimentPersnlDcsnDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AbnExperimentPersnlDcsnDef
- **Relationship type:** relationship
- **Refers to:** AbnExperimentPersnlDcsnDef

### ExperimentStartedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0

### ExperimentState

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 68.0

### ExperimentStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 68.0

### ExperimentStoppedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0

### PersonalizationDecisionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** PersonalizationDecision
- **Relationship type:** relationship
- **Refers to:** [PersonalizationDecision](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-personalizationdecision.html)

