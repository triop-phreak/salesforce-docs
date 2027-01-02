---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e92b8cad14cd518c49126f9b30b82efca4b1bd6a5dd6cb2f53d60db125e3e799
title: PricebookEntryAdjustment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-pricebookentryadjustment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebookentryadjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64eb5b8b61b090995f49304d7d6d6b4152d396eb17facc4d81878020d26b3188
products:
  - Salesforce Platform
---
# PricebookEntryAdjustment

Read-only junction object created when you associate a price adjustment schedule with a price book entry.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available only if the B2B Commerce license is enabled.

## Fields

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 55.0

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** For internal use only.

### PriceAdjustmentScheduleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the price book entry adjustment.
- **Relationship name:** PriceAdjustmentSchedule
- **Relationship type:** masterdetail
- **Refers to:** [PriceAdjustmentSchedule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmentschedule.html)

### PricebookEntryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the price book entry that this price book entry adjustment is associated with.
- **Relationship name:** PricebookEntry
- **Relationship type:** relationship
- **Refers to:** [PricebookEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebookentry.html)

### SchedulePriority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0

