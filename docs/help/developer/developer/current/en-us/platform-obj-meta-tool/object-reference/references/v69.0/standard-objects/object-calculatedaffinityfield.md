---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38eb59db84c5aee5077d33bef451b58226690545f0afc05fd289c0bf37e3205e
title: CalculatedAffinityField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-calculatedaffinityfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculatedaffinityfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea0ec6a97ead493eb7364eb067b6b4454622166ea7ff7c7959accc27cfee3eab
products:
  - Salesforce Platform
---

# CalculatedAffinityField

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Fields

### CalculatedAffinityFieldDefId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** CalculatedAffinityFieldDef
- **Relationship type:** relationship
- **Refers to:** CalculatedAffinityFieldDef

### CalculatedAffinityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** CalculatedAffinity
- **Relationship type:** masterdetail
- **Refers to:** [CalculatedAffinity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculatedaffinity.html)

### CalculatedInsightId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** CalculatedInsight
- **Relationship type:** relationship
- **Refers to:** MktCalculatedInsight

### ContentObjectFieldId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ContentObjectField
- **Relationship type:** relationship
- **Refers to:** MktDataModelField

