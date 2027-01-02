---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 109f7304b8eb686b7291446fe85dd90d4f64a0289890e15fa8d8942fe21d3a24
title: TimeSlot
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_timeslot.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_timeslot.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9a06c87a7ff80a1fd87fb8ba196f59292ac206f3b2540a6e2ba66e7427a24ba
products:
  - Consumer Goods
---
# TimeSlot

Represents a period of time on a specified day of the week during which work can be performed in Field Service, Salesforce Scheduler, or Workforce Engagement. Operating hours consist of one or more time slots.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DayOfWeek

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The day of the week when the time slot takes place. Possible values are: Friday Monday Saturday Sunday Thursday Tuesday Wednesday. The default value is Sunday .

Possible values are:

-   `Friday`
-   `Monday`
-   `Saturday`
-   `Sunday`
-   `Thursday`
-   `Tuesday`
-   `Wednesday`

### EndTime

**Type:** time

**Properties:** Create, Filter, Sort, Update

**Description:** The time when the time slot ends.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this record.

### OperatingHoursId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The operating hours that the time slot belongs to. An operating hours’ time slots appear in the Operating Hours related list. This field is a relationship field.

**Relationship Name:** OperatingHours

**Relationship Type:** Master-Detail

**Refers To:** OperatingHours

### StartTime

**Type:** time

**Properties:** Create, Filter, Sort, Update

**Description:** The time when the time slot starts.

### TimeSlotNumber

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The name of the time slot. The name is auto-populated to a day and time format—for example, Monday 9:00 AM - 10:00 PM—but you can manually update it.

### Type

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The type of time slot. Possible values are Normal and Extended . Default value must be Normal . You can choose to use Extended to represent overtime shifts.

Possible values are:

-   `Extended`
-   `Normal`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TimeSlotHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
