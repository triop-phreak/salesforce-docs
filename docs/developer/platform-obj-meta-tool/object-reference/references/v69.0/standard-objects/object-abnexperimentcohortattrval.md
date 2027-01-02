---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87610b0bfe2c5dfc9534342cd0c07382529bdb5314f4acadda26d70ac4758a6d
title: AbnExperimentCohortAttrVal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-abnexperimentcohortattrval.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-abnexperimentcohortattrval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e317a67970cf3a08eb6b69fff145a2d12c705dfd3562f082ee1f015b7de2099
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

