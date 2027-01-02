---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39310e0e5f713e5b3aee13bcd86ccdba36912c789d3b7eacc9a9b4c76f6ef3dd
title: AbnExperimentPersnlDcsn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-abnexperimentpersnldcsn.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperimentpersnldcsn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c132c1785cd2056da7aa5ab0b483f2d0b4d8c639f2d55c1df53451b8a408204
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

