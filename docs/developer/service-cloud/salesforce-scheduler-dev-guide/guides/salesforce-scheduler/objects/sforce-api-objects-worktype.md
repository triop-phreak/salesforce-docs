---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59fadf0d3e4672750480fb1b545db39c8c511e12739468a02e54d5707f9dc5e3
title: WorkType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-worktype.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-worktype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93f31189e7990edd5f9b4771acbc7059921731804a4b44189e1062bae9f1a291
products:
  - Scheduler
---

# WorkType

Represents a type of work to be performed in Salesforce Scheduler. This object is available in API version 38.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, search(), undelete(), `update()`, `upsert()`

Work types are templates representing an appointment topic (work type group) with an appointment location (service territory). Defines key appointment parameters such as appointment duration, prep and wrap-up buffers, and availability timings.

## Special Access Rules

Salesforce Scheduler must be enabled.

## Usage

You can specify meeting preparation and wrap-up time by specifying BlockTimeBeforeAppointment and BlockTimeAfterAppointment. Specify the units of time as minutes or hours. During appointment scheduling, the number of available time slots is automatically adjusted to accommodate the before and after buffer time. By default, the before and after appointment buffers aren’t reflected on the service resource’s Salesforce calendar. Enable the [Block Resource Availability setting](https://help.salesforce.com/s/articleView?id=ls_turn_on_block_resource.htm&type=5&language=en_US) to reflect the before and after appointment buffers on the Salesforce calendar.

**note:** Don’t specify more than 24 hours as buffer time.

Timeframe Start and Timeframe End show time slots in a dynamic time frame based on when a user books an appointment. Salesforce Scheduler shows only time slots that start after the duration that is set in Timeframe Start and end before the duration that is set in Timeframe End. For example, you’ve set Timeframe Start to 2 days and Timeframe End to 5 days and a user schedules an appointment on Sep 13, 10:00 AM. Then, only time slots that start on or after Sep 15, 10:00 AM and end on or before Sep 18, 10:00 AM are shown.

## Fields

### AppointmentCategoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the appointment category that’s assigned to the work type. This field is available in API version 58.0 and later. This field is a relationship field.
-   **Relationship Name**: AppointmentCategory
-   **Relationship Type**: Lookup
-   **Refers To**: AppointmentCategory

### ApptStartTimeIntvlInMin

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specify the time interval in minutes between appointment start times. For example, if you set the interval as 15, appointments can then begin at the top of the hour and at 15-minute intervals thereafter (10:00 AM, 10:15 AM, 10:30 AM). Valid values can be between 5 through 720. This field is available in API version 57.0 and later.

**note:** If you don’t specify a value for this field, Salesforce Scheduler considers the value specified in the default scheduling policy.

### AttendeeLimit

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The maximum number of attendees for a group service appointment in a shift. This field is considered when the appointment mode is Group. Available in API version 61.0 and later.

### BlockTimeAfterAppointment

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specify the after buffer time for the service appointment.

**note:** In Salesforce Scheduler, during appointment scheduling, the number of available time slots is automatically adjusted to accommodate the after buffer time.

### BlockTimeAfterUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specify the unit of time for BlockTimeAfterAppointment.
-   **Default value**: `Minutes`
-   **Possible values**:

    -   `Hours`
    -   `Minutes`

### BlockTimeBeforeAppointment

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specify the before buffer time for the service appointment.

**note:** In Salesforce Scheduler, during appointment scheduling, the number of available time slots is automatically adjusted to accommodate the before buffer time.

### BlockTimeBeforeUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specify the unit of time for BlockTimeBeforeAppointment.
-   **Default value**: `Minutes`
-   **Possible values**:

    -   `Hours`
    -   `Minutes`

### DefaultAppointmentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The default appointment type of the work type. In Lobby Management, the Scheduled Service Appointments list only shows appointments that are set to `At Branch`.
-   **Possible values**:

    -   `Phone`
    -   `At Branch`
    -   `Video`

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the work type. Try to add details about the task or tasks that this work type represents.

### DurationInMinutes

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The estimated duration of the work type in minutes.

### DurationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Defaulted on create, Restricted picklist, Sort, Update
-   **Description**: The unit of the `Estimated Duration`: Minutes or Hours.

### EstimatedDuration

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The estimated length of the work. The estimated duration is in minutes or hours based on the value selected in the `Duration Type` field.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the work type was last modified. Its label in the user interface is `Last Modified Date`.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date when the work type was last viewed by the current user.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the work type.

### OperatingHoursId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the operating hours that’s assigned to the work type. If a service resource needs special operating hours, create them in Setup and select them in the `Operating Hours` lookup field on the member’s detail page. This is a relationship field.
-   **Relationship Name**: OperatingHours
-   **Relationship Type**: Lookup
-   **Refers To**: OperatingHours

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The work type’s owner. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### TimeFrameEndUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specify the unit of time for TimeFrame End.
-   **Default value**: `Days`
-   **Possible values**:

    -   `Days`
    -   `Hours`

### TimeFrameStartUnit

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specify the unit of time for TimeFrame Start.
-   **Default value**: `Days`
-   **Possible values**:

    -   `Days`
    -   `Hours`

### TimeframeEnd

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specify the timeframe end to show only time slots that end before the duration that is set in Timeframe End.

### TimeframeStart

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specify the timeframe start to show only time slots that start after the duration that is set in Timeframe Start.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[WorkTypeChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_change_event.htm) (API version 48.0): Change events are available for the object.

[WorkTypeFeed](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_feed.htm): Feed tracking is available for the object.

[WorkTypeHistory](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

[WorkTypeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_ownersharingrule.htm): Sharing rules are available for the object.

[WorkTypeShare](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_associated_objects_share.htm): Sharing is available for the object.

