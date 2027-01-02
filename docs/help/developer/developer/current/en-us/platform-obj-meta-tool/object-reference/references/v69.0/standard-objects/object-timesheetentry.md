---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d40775f2eb4c4ec84b00890056b96f7719bf9331237b350bc7e0e233cbd1f0ae
title: TimeSheetEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-timesheetentry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheetentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f45a0394e74c852ba3d2b425ad4babfc3b63d8a3564f81f377f8f51f77a96dd5
products:
  - Salesforce Platform
---
# TimeSheetEntry

Represents a span of time that a service resource spends on a field service task.

Time sheets are composed of time sheet entries. Time sheet entries typically track individual tasks like travel or asset repair.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Notes on how the time was spent. For example, “This service took longer than normal because the machine was jammed.”

### DurationInMinutes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Minutes recorded on the time sheet entry.

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time the activity finished.

### LocationTimeZone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 50.0
- **Description:** Time zone of the location where the activity occurred.

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time the activity began.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The status of the time sheet entry. The picklist includes the following values, which can be customized:

- New
- Submitted
- Approved

### Subject

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Activity performed; for example, repair, lunch, or travel.

### TimeSheetEntryNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the time sheet entry.

### TimeSheetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The time sheet associated with the time sheet entry.
- **Relationship name:** TimeSheet
- **Relationship type:** masterdetail
- **Refers to:** [TimeSheet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheet.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of work performed. The picklist includes the following values, which can be customized:

- Direct
- Indirect

### WorkOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The work order related to the time sheet entry. Work orders are searchable by their content.
- **Relationship name:** WorkOrder
- **Relationship type:** relationship
- **Refers to:** [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### WorkOrderLineItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The work order line item related to the time sheet entry. Work order line items are searchable by their content.
- **Relationship name:** WorkOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TimeSheetEntryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [TimeSheetEntryFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TimeSheetEntryHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

