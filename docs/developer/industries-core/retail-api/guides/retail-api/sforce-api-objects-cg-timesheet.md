---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15e39fffd5bc2fb23c60e9c16a71b6b2835f9c171e7c5ddd67c74170d2dc6ebc
title: TimeSheet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-cg-timesheet.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-cg-timesheet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5293a5fd16c217b74a046c775f7888fd513800beb037d5937dd8e78453db3662
products:
  - Consumer Goods
---

# TimeSheet

Represents a schedule of an assignee's time in Consumer Goods Cloud. This object is available in API v65.0 and later. Time sheets are composed of time sheet entries, which typically track individual tasks.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Consumer Goods Cloud must be enabled.

## Fields

### AssigneeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The related record to which this timesheet is assigned.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Available only if the multicurrency feature is enabled. Contains the ISO code for any currency allowed by the organization. The label in the user interface is `Currency ISO Code`.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The last day the time sheet covers.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last interacted with this record, directly or indirectly.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, it’s possible that the user only accessed this record or list view (LastReferencedDate), but not viewed it.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The owner of the time sheet.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The first day the time sheet covers.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of the time sheet. The picklist includes the following values, which can be customized:

    -   New
    -   Submitted
    -   Approved

### TimeSheetEntryCount

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: (Read Only) The number of related time sheet entries.

### TimeSheetNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated number identifying the time sheet.

### TotalDurationInHours

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: Represents the sum total of the duration field of all the time sheet entries related to the time sheet object in hours.

### TotalDurationInMinutes

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Represents the sum total of the duration field of all the time sheet entries related to the time sheet object in minutes.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

-   **[TimeSheetChangeEvent](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-change-event.md) (API version 48.0)**: Change events are available for the object.
-   **[TimeSheetFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed tracking is available for the object.
-   **[TimeSheetHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for tracked fields of the object.
-   **[TimeSheetOwnerSharingRule](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-ownersharingrule.md)**: Sharing rules are available for the object.
-   **[TimeSheetShare](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-share.md)**: Sharing is available for the object.

