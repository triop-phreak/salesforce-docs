---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35a0b87e7e8b1d77675d2736c8a875e90372df376d3f184bf42a5964291126b7
title: DepreciationPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-depreciationplan.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-depreciationplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 363d9ef7ecbaac33d492b48299610541cd94ae29dad3599e9b66aaaf162b8214
products:
  - Salesforce Platform
---

# DepreciationPlan

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DeprCalcFreq

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### DepreciationMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Depreciation Plan.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DepreciationPlanHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DepreciationPlanFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

