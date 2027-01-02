---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4747b708c81e32892763a7146d43b73b1b659f05dee528005077ae6554d249be
title: AssetDepreciationScheduleEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-assetdepreciationscheduleentry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdepreciationscheduleentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b38f806bde3f9144f035eb6086c4e1f67df655824dc6e7a35e5e32373d49494c
products:
  - Salesforce Platform
---
# AssetDepreciationScheduleEntry

## Version

Introduced in API version 65.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`

## Fields

### AssetDepreciationId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 65.0
- **Relationship name:** AssetDepreciation
- **Relationship type:** masterdetail
- **Refers to:** [AssetDepreciation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdepreciation.html)

### AssetDepreciationScheduleEntryNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### DepreciatedValue

- **Type:** currency
- **Properties:** Filter, Sort

### DepreciationPeriodEndDate

- **Type:** date
- **Properties:** Filter, Group, Sort

### DepreciationPeriodNumber

- **Type:** int
- **Properties:** Filter, Group, Sort

### DepreciationPeriodStartDate

- **Type:** date
- **Properties:** Filter, Group, Sort

