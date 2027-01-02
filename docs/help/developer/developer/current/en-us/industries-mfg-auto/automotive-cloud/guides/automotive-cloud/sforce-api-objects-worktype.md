---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 975b3406bf3ed74226d62326ce964546902c3c06c40a0a458818be41f5d752c5
title: WorkType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-worktype.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-worktype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50a382100f8e2646992d1980f49e65464e759d634fbf532321f30b56b03ee561
products:
  - Automotive
---

# WorkType

Represents a type of work to be performed for a dealer location. Work types are templates that associate a work group to a service territory. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Automotive and Automotive Scheduler must be enabled.

## Fields

### `ApptStartTimeIntvlInMin`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specify the time interval in minutes between appointment start times.

### `BlockTimeAfterAppointment`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specify the after buffer time for the service appointment.

### `BlockTimeAfterUnit`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specify the unit of time for BlockTimeAfterAppointment. Possible values are: The default value is `Minutes`.

-   `Hours`—Hour(s)
-   `Minutes`—Minute(s)

### `BlockTimeBeforeAppointment`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specify the before buffer time for the service appointment.

### `BlockTimeBeforeUnit`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specify the unit of time for BlockTimeBeforeAppointment. Possible values are: The default value is `Minutes`.

-   `Hours`—Hour(s)
-   `Minutes`—Minute(s)

### `Description`

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the work type.

### `DurationInMinutes`

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort

### `DurationType`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The unit of the Estimated Duration: Minutes or Hours. Possible values are: The default value is `Hours`. `Hours`, or `Minutes`.

### `EstimatedDuration`

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The estimated length of the work. The estimated duration is in minutes or hours based on the value selected in the Duration Type field.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the work type was last modified.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the work type was last viewed by the current user.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the work type.

### `OperatingHoursId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the operating hours that’s assigned to the work type. If a service resource needs special operating hours, create them in Setup and select them in the Operating Hours lookup field on the member’s detail page. This field is a relationship field.
-   **Relationship Name**: OperatingHours
-   **Relationship Type**: Lookup
-   **Refers To**: OperatingHours

### `OwnerId`

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The work type’s owner. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### `TimeFrameEndUnit`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specify the unit of time for TimeFrame End. Possible values are: The default value is `Days`.

-   `Days`—Day(s)
-   `Hours`—Hour(s)

### `TimeFrameStartUnit`

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specify the unit of time for TimeFrame Start. Possible values are: The default value is `Days`.

-   `Days`—Day(s)
-   `Hours`—Hour(s)

### `TimeframeEnd`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specify the timeframe end to show only time slots that end before the duration that is set in Timeframe End.

### `TimeframeStart`

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specify the timeframe start to show only time slots that start after the duration that is set in Timeframe Start.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [WorkTypeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.
-   [WorkTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.
-   [WorkTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.
-   [WorkTypeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.
-   [WorkTypeShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm): Sharing is available for the object.

