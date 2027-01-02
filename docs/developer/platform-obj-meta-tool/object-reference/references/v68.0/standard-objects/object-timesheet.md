---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27e3a5c0afc1a3d2b80707d356abf33e4343713ab56f2aa407d158765dec7747
title: TimeSheet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-timesheet.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33d81ef28ffe91955d8ebed3fbd920defa0fc80ccce050e63eb0dd1249bca038
products:
  - Salesforce Platform
---
# TimeSheet

Represents a schedule of a service resource’s time in Field Service or Workforce Engagement.

Time sheets are composed of time sheet entries, which typically track individual tasks like travel or asset repair.

## Version

Introduced in API version 40.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service or Workforce Engagement must be enabled.

## Fields

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The last day the time sheet covers.

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The service resource whose time is being tracked with the time sheet.
- **Relationship name:** ServiceResource
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The first day the time sheet covers.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The status of the time sheet. The picklist includes the following values, which can be customized:

- New
- Submitted
- Approved

### TimeSheetEntryCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** (Read Only) The number of related time sheet entries.

### TimeSheetNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the time sheet.

### TotalDurationInHours

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** Represents the sum total of the duration field of all the time sheet entries related to the time sheet object in hours.

### TotalDurationInMinutes

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** Represents the sum total of the duration field of all the time sheet entries related to the time sheet object in minutes.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TimeSheetChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [TimeSheetFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TimeSheetHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TimeSheetOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TimeSheetShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

