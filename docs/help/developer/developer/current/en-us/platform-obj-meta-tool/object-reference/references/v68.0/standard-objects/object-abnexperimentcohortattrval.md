---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfda2e91a1a4b43feccb70162b5da2bd2e7fc710dfbaa91da9da9c31326057bb
title: AbnExperimentCohortAttrVal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-abnexperimentcohortattrval.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperimentcohortattrval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a07caa0979a9d530d9cc002fff22afdcea0f1a0f235296f2bcda6b4d3c03a21e
products:
  - Salesforce Platform
---
# AbnExperimentCohortAttrVal

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### AbnExperimentCohortAttrValDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AbnExperimentCohortAttrValDef
- **Relationship type:** relationship
- **Refers to:** AbnExperimentCohortAttrValDef

### AbnExperimentCohortId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** AbnExperimentCohort
- **Relationship type:** masterdetail
- **Refers to:** [AbnExperimentCohort](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperimentcohort.html)

### PersonalizationAttributeEnum

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### PersonalizationAttributeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** PersonalizationAttribute
- **Relationship type:** relationship
- **Refers to:** PersonalizationAttribute

### Value

- **Type:** textarea
- **Properties:** Nillable

