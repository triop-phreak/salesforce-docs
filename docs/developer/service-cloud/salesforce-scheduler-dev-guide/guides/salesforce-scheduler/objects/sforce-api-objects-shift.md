---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fccdaa27b7b2abac5a5d3a8ec8ea4125a941da93892001b2acefff6b69d7cb9
title: Shift
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/objects/sforce-api-objects-shift.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/sforce-api-objects-shift.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd65e0e7523413cf485fb79073f0cc8ca3cbd113432992712316a415983d184f
products:
  - Scheduler
---

# Shift

Represents a shift for service resource scheduling. This object is available in API version 46.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Salesforce Scheduler is enabled. Users have Shift permission.

## Usage

**Salesforce Scheduler Recurring Shifts**

Use the `RecurrencePattern` field to specify the recurrence pattern for recurring shifts. These recurrence patterns, called reference rules or "RRULES", support a subset of the RFC 5545 standards. This table includes common RRULE examples.

| Recurrence Pattern                                         | RRULE Example                                                       |
| ---------------------------------------------------------- | ------------------------------------------------------------------- |
| Every day for five days                                    | `RRULE:FREQ=DAILY;INTERVAL=1;COUNT=5`                               |
| Every two weeks on Monday and Friday for 10 occurrences    | `RRULE:FREQ=WEEKLY;INTERVAL=2;BYDAY=MO,FR;COUNT=10`                 |
| Monthly on the first day of the month until August 1, 2022 | `RRULE:FREQ=MONTHLY;INTERVAL=1;BYMONTHDAY=1;UNTIL=20220801T100000Z` |

The RRULE defined by `RecurrencePattern` supports a subset of the RFC 5545 standard for internet calendaring and scheduling. Supported RRULE parts include FREQ, BYMONTH, BYMONTHDAY, BYDAY, BYSETPOS, INTERVAL, UNTIL, and COUNT.

When the event record is saved, the RRULE might be modified to follow the required format:

- The RRULE parts are placed in the following order: FREQ, BYMONTH, BYMONTHDAY, BYDAY, BYSETPOS, INTERVAL, UNTIL, and COUNT.
- Any missing default values are inserted. For example, if the RRULE doesn't include INTERVAL, then `INTERVAL=1` is added.
- The RRULE is prefaced with `RRULE:` if that preface is missing.

| RRULE Part | Supported RFC 5545 Implementation                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FREQ       | Required. Indicates the type of recurrence rule. Allowed values are:<ul><li>`DAILY`— supported parts include FREQ, INTERVAL, UNTIL, and COUNT.</li><li>`WEEKLY`—supported parts include INTERVAL, UNTIL, COUNT, and BYDAY. BYDAY is required, but can't be preceded by a number.<br/>For example, to indicate weekly on Tuesday and Thursday until September 1 2022, use `RRULE:FREQ=WEEKLY;UNTIL=20220901T000000Z;BYDAY=TU,TH`</li><li>`MONTHLY`—supported patterns include:<ul><li>BYMONTHDAY<br/>For example, to indicate monthly on the third day of the month use: `RRULE:FREQ=MONTHLY;BYMONTHDAY=3`</li><li>BYDAY and BYSETPOS<br/>For example, to indicate the last weekday of the month, use `RRULE:FREQ=MONTHLY;BYDAY=MO,TU,WE,TH,FR;BYSETPOS=-1`</li><li>BYDAY, where the BYDAY values are specified with a numeric value<br/>For example, to indicate monthly on the first Friday for 10 occurrences, use `RRULE:FREQ=MONTHLY;COUNT=10;BYDAY=1FR`</li></ul></li></ul> |
| BYMONTH    | The month. Valid values are `1` to `12`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| BYMONTHDAY | The day of the month. Valid values are `1` to `31`. If BYMONTHDAY is `31` and the month has fewer than 31 days, the event is created on the last day of the month.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| BYDAY      | A comma-separated list of days of the week. Valid values are `SU`, `MO`, `TU`, `WE`, `TH`, `FR`, `SA`. For RRULES with monthly frequency, BYDAY must be one of:<ul><li>a single day</li><li>weekend days</li><li>week days</li><li>every day of the week</li></ul> Each BYDAY value can be preceded by an integer that indicates the nth occurrence of a specific day within the monthly RRULE. Allowed values are `-1`, `1`, `2`, `3`, and `4`. You can't use different numbers in the BYDAY values. For example, this RRULE isn’t supported: `RRULE:FREQ=MONTHLY;INTERVAL=2;COUNT=10;BYDAY=1SU,-1SU` If BYDAY values are prefaced with a number, the RRULE can't include BYSETPOS.                                                                                                                                                                                                                                                                                             |
| BYSETPOS   | A comma-separated list of values that correspond to the nth occurrence within the set of recurrence instances specified by the rule. Valid values are `-1`, `1`, `2`, `3`, or `4`. Default value is `1`. For example, to indicate the last weekday of the month, use: `RRULE:FREQ=MONTHLY;BYDAY=MO,TU,WE,TH,FR;BYSETPOS=-1`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| INTERVAL   | The repetition interval. Valid values are:<ul><li>an integer between `1` and `31` if FREQ=DAILY</li><li>an integer between `1` and `26` if FREQ=WEEKLY</li><li>an integer between `1` and `12` if FREQ=MONTHLY</li></ul>Default value is `1`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| UNTIL      | Specifies the datetime in UTC format when the recurrence rule stops. The supported format is yyyyMMddTHHmmssZ, for example: 20210419T083000Z. An RRULE can't contain both UNTIL and COUNT. A recurring event without either UNTIL or COUNT leads to an error.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| COUNT      | The number of occurrences. Allowed values are 1–120. An RRULE can't contain both UNTIL and COUNT. A recurring event without either UNTIL or COUNT leads to an error.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

## Fields

### AppointmentCategoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: This field is a relationship field. Available in API version 61.0 and later.
- **Relationship Name**: ShiftAppointmentCategory
- **Relationship Type**: Lookup
- **Refers To**: AppointmentCategory

### BackgroundColor

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Sets a background color for shifts shown in the UI. Use a 3- or 6-digit hexadecimal format. For example, \#FF00FF. Available in API version 55.0 and later.

### EndTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time that the shift ends.

### Label

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The label that a shift is given.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the current user last viewed a related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the current user last viewed this record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the shift. This is a polymorphic relationship field.
- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### RecurrenceEndDate

- **Type**: date
- **Properties**: Create, Group, Nillable, Sort, Update
- **Description**: The date when the recurrence period ends. The date must be after the Recurrence Start Date. The value for this field is retrieved from the pattern defined in the RecurrencePattern field. You can define the end date by using the COUNT or UNTIL parameter in the RecurrencePattern field. If you specify a value in this field and define a recurrence pattern, Salesforce Scheduler overrides the value with the end date in the recurrence pattern. The recurrence period is limited to 180 days. This field is available in API version 56.0 and later.

### RecurrencePattern

- **Type**: string
- **Properties**: Create, Group, Nillable, Sort, Update
- **Description**: The RRULE that describes the recurrence pattern for recurring shifts. Supports a subset of the RFC 5545 standard for internet calendaring and scheduling. See the Salesforce Scheduler Recurring Shifts section in this topic for usage examples. The period for the recurrence pattern is limited to 180 days. This field is available in API version 56.0 and later.

### RecurrenceStartDate

- **Type**: date
- **Properties**: Create, Group, Nillable, Sort, Update
- **Description**: The date when the recurrence period begins. The date must be before the Recurrence End Date. The value for this field is retrieved from the StartTime field. Don’t modify the value for this field. This field is available in API version 56.0 and later.

### ServiceResourceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the service resource the shift belongs to. Available in API versions 47.0 and later. This is a relationship field.
- **Relationship Name**: ServiceResource
- **Relationship Type**: Lookup
- **Refers To**: ServiceResource

### ServiceTerritoryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the service territory the shift belongs to. Available in API versions 47.0 and later. This is a relationship field.
- **Relationship Name**: ServiceTerritory
- **Relationship Type**: Lookup
- **Refers To**: ServiceTerritory

### ShiftNumber

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The number automatically given to the shift upon creation.

### StartTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date and time that the shift starts.

### Status

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Describes the status of the shift. Users can create custom values.
- **Default value**: `Tentative`
- **Possible values**:

  - `Confirmed`
  - `Fixed`
  - `Published`
  - `Tentative`

### StatusCategory

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Describes the status of the shift using static values. This field is derived from `Status` using the mapping defined in setup.
- **Possible values**:

  - `Confirmed`
  - `Published`
  - `Tentative`

### TimeSlotType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Type of time slot for the shift. The same setup values as the `TimeSlot` field in the `OperatingHours` object.
- **Default value**: `Normal`
- **Possible values**:

  - `Extended`
  - `Normal` (default value)

### Type

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Type of shift. This field is available in API version 56.0 and later.
- **Default value**: `Regular`
- **Possible values**:

  - `Recurring`
  - `Regular`

### WorkTypeGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the work type group the shift belongs to. Available in API versions 54.0 and later. This is a relationship field.
- **Relationship Name**: WorkTypeGroup
- **Relationship Type**: Lookup
- **Refers To**: WorkTypeGroup
