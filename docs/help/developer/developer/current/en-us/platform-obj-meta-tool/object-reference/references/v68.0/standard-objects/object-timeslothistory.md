---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be8217129140cb01b84c4ccf2be55be5a46aae7afa7b4cee9899893ed34cde16
title: TimeSlotHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-timeslothistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timeslothistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03e696c6e0f15599e778931601da3a58d9a145719a03f9e60528141b2a5cdd54
products:
  - Salesforce Platform
---

# TimeSlotHistory

Represents the history of changes made to tracked fields on a time slot.

## Version

Introduced in API version 38.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Field Service must be enabled in your organization, and field tracking for time slot fields must be configured.

## Fields

### Field

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The name of the field that was changed.

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The new value of the field that was changed.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The value of the field before it was changed.

### TimeSlotId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the time slot being tracked. The history is displayed on the detail page for this record.
- **Relationship name:** TimeSlot
- **Relationship type:** relationship
- **Refers to:** [TimeSlot](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timeslot.html)

