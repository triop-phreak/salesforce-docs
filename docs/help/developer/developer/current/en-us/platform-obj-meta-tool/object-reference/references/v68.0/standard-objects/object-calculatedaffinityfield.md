---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63ea10e8d6384f8a5317c5c65cd3dc456daa680e26163f98eebe834c5aa7cab9
title: CalculatedAffinityField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-calculatedaffinityfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calculatedaffinityfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e30c03f08800ef66a839efc0251b8026af3c0ea1e3ea4d2ec0582e06ec470364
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

