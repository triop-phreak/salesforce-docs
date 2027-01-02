---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7539d9f2f7da9515a68d1d548f5f5f33c1f1b03dd32e04739357ba6ee9a9114
title: CourseOfferingSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-courseofferingschedule.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofferingschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce255197684ace8eae5d276b36f74b67c6792c75b15a9a2cddb1501546dd55df
products:
  - Education
---

# CourseOfferingSchedule

Represents information about the schedule defined for a Course Offering. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CourseOfferingId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The Course Offering that's associated with the Course Offering Schedule.

    This field is a relationship field.

-   **Relationship Name**: CourseOffering
-   **Relationship Type**: Lookup
-   **Refers To**: CourseOffering

### CourseOfferingScheduleTmplId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Course Offering Schedule Template associated with the Course Offering Schedule. If a Course Offering Schedule Template is specified, the `StartTime`, `EndTime` and `Days` from the Course Offering Schedule Template are used.

    This field is a relationship field.

-   **Relationship Name**: CourseOfferingScheduleTmpl
-   **Relationship Type**: Lookup
-   **Refers To**: CourseOfferingScheduleTmpl

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The description of the Course Offering Schedule Template.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the course offering schedule.

### EndTime

-   **Type**: time
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The time of day when the Course Offering meeting ends.

### IsFriday

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the Course Offering occurs on Friday.
-   **Default value**: `false`

### IsLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the record is locked (true) or not (false).
-   **Default value**: `false`

### IsMonday

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the Course Offering occurs on Monday.
-   **Default value**: `false`

### IsSaturday

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the Course Offering occurs on Saturday.
-   **Default value**: `false`

### IsSunday

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the Course Offering occurs on Sunday.
-   **Default value**: `false`

### IsThursday

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the Course Offering occurs on Thursday.
-   **Default value**: `false`

### IsTuesday

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the Course Offering occurs on Tuesday.
-   **Default value**: `false`

### IsWednesday

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates that the Course Offering occurs on Wednesday.
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The education facility Location that's associated with the Course Offering Schedule.

    This field is a relationship field.

-   **Relationship Name**: Location
-   **Relationship Type**: Lookup
-   **Refers To**: Location

### MayEdit

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the record can be edited (true) or not (false).
-   **Default value**: `false`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name for this record.

### RecurrencePattern

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The RRULE that describes the recurrence pattern for the course offering schedule. Supports a subset of the RFC 5545 standard for internet calendaring and scheduling. For example, a recurrence pattern of every day for five days would be RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The start date of the course offering schedule, which is required when there is a recurrence pattern.

### StartTime

-   **Type**: time
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The time of day when the Course Offering meeting starts.

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of course offering schedule, such as class, lab, or exam.

