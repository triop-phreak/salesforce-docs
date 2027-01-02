---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6313a7e029d9d74effd3639185dd7cd84c0e753bfb3cbfd159c029507a6dfaeb
title: AssetDepreciation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assetdepreciation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdepreciation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46e78b2382db85e2d2975b1dfdf01eb8b2ea8aad21b21e22cce4e8c3144cc02c
products:
  - Salesforce Platform
---

# AssetDepreciation

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccumulatedDepreciation

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### AcquisitionCost

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Asset
- **Relationship type:** masterdetail
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### CurrentBookValue

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### DepreciationDayOfMonth

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### DepreciationEndDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort

### DepreciationPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** DepreciationPlan
- **Relationship type:** relationship
- **Refers to:** [DepreciationPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-depreciationplan.html)

### DepreciationPostingPeriod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### DepreciationStartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Asset Depreciation.

### NextDepreciationDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort

### SalvageValue

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update

### UsefulLife

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### UsefulLifeUnit

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AssetDepreciationHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AssetDepreciationFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

