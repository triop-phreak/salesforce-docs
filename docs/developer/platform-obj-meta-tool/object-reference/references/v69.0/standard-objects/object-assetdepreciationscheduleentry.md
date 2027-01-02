---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f772a121bbec589a7e1f57539229aabef868015a2db00b1d076baee109ce3346
title: AssetDepreciationScheduleEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assetdepreciationscheduleentry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdepreciationscheduleentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c47301444184a6034851ce2b7fa048c21ba15336a1ca05aae779eff2dad7f5af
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

