---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 340b78569f31e64d6290bcf294044167d9083b624062f2cefe1293dda893f630
title: TimeSlot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-timeslot.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-timeslot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec66fcc105d9741b914ee37a1bfce5292506e7080fc126b0d1009394087286de
products:
  - Public Sector
---

# TimeSlot

Represents a range of time on a specified day of the week during which a provider or practitioner offers service. Operating hours consist of one or more time slots. Operating hours consist of one or more time slots.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Provider Management is enabled in your org. To access the object, you need the Provider Management Access permission set or the Provider Management permission set license. Partner users need the Provider Management for Partner permission set or permission set license.

## Fields

### DayOfWeek

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The day of the week when the time slot takes place.

### EndTime

-   **Type**: time
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The time when the time slot ends.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### MaxAppointments

-   **Type**: int
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
-   **Description**: Maximum number of appointments for a single time slot. Available in API version 47.0 and later.

### OperatingHoursId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The operating hours that the time slot belongs to. An operating hours’ time slots appear in the Operating Hours related list.

    This is a relationship field.

-   **Relationship Name**: OperatingHours
-   **Relationship Type**: Lookup
-   **Refers To**: OperatingHours

### StartTime

-   **Type**: time
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The time when the time slot starts.

### TimeSlotNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the time slot. The name is auto-populated to a day and time format—for example, `Monday 9:00 AM - 10:00 PM`—but you can manually update it if you wish.

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of time slot. Possible values are `Normal` and `Extended`. You may choose to use `Extended` to represent overtime shifts.

### WorkTypeGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Work type group assigned to the time slot. Available in API version 47.0 and later.

    This is a relationship field.

-   **Relationship Name**: WorkTypeGroup
-   **Relationship Type**: Lookup
-   **Refers To**: WorkTypeGroup

## Usage

Operating hours are composed of time slots, which indicate the hours of operation for a particular day. After you create operating hours, create time slots for each day. For example, if the operating hours should be 8 AM to 5 PM Monday through Friday, create five time slots, one per day. To reflect breaks such as lunch hours, create multiple time slots in a day: for example, `Monday 8:00 AM – 12:00 PM` and `Monday 1:00 PM – 5:00 PM`.

**tip:** Time slots don’t come with any built-in rules, but you can create Apex triggers that limit time slot settings in your org. For example, you may want to restrict the start and end times on time slots to half-hour increments, or to prohibit end times later than 8 PM.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [TimeSlotChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) 

    - : Change events are available for the object.









