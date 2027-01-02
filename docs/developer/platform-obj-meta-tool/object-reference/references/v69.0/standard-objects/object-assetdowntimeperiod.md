---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8896c34b78a134a0b60b2fbd1e2659bb1a0e11e37dc97e106373f232b3702806
title: AssetDowntimePeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assetdowntimeperiod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdowntimeperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18185439498abc540ae9079f732c7335ad0fd0991204c4e1fefd3aeffc9d9f35
products:
  - Salesforce Platform
---

# AssetDowntimePeriod

Represents a period during which an asset is not able to perform as expected. Downtime periods include planned activities, such as maintenance, and unplanned events, such as mechanical breakdown.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetDowntimePeriodNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique number of this asset downtime period record.

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the asset this asset downtime period record is for.
- **Relationship name:** Asset
- **Relationship type:** masterdetail
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of this asset downtime period.

### DowntimeType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The type of this asset downtime period.
- **Possible values:**
  - **Planned** — Planned
  - **Unplanned** — Unplanned

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The time this asset downtime period ended.

### IsExcluded

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Whether this asset downtime period is excluded from the calculation of accumulated downtime and accumulated unplanned downtime, and therefore not included in availability and reliability calculations.
- **Default value:** false

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The time this asset downtime period started.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AssetDowntimePeriodHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AssetDowntimePeriodFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

