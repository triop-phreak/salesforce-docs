---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 706796cab342ab433da19c08a468363222c7eb3f70faaec84222ceb9365920a0
title: WorkCapacityUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workcapacityusage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workcapacityusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12e446c1f4b4a8fa38003cd42dcd50d11e16446f7493634ecebf5440394e5228
products:
  - Salesforce Platform
---
# WorkCapacityUsage

Represents the capacity usage in a specific service territory for a workstream or for the whole service territory in a given period.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AvailCapacityHours

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** This value is copied from the `AvailCapacityHours` of the WorkCapacityAvailability object for the service territory on the same date.

### CapacityLimitRelaxation

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Defines the relaxation behavior that determines the limit override policy for this limit if the limit override policy is set per limit in Field Service Settings. If the limit override policy isn’t set per limit, this value is ignored. Valid strings are:

- Empty value - no limit override
- 0 - limit override starts at midnight on the day of service
- Positive integer - limit override starts this number of hours after midnight. the maximum value is 23.
- Negative integer - limit override starts this number of hours before midnight. The maximum value is 336.

### ConsumptionToLimitRatio

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort
- **Description:** (Time consumed in hours / Limit in hours) * 100

Note the following exceptions.

- If a limit isn’t defined (-1) the ratio is -1 (even if consumption is 0 or higher).
- If consumption is 0, and the limit is a number greater than 0, then the ration is 0.
- If consumption is 0 and the limit is 0, the ration is 100% hard-coded.
- If consumption is greater than 0 and the limit is 0, the ration is calculated as if the limit = 0.99 in order to get a result that’s higher than 100%.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort
- **Description:** End date of the time period for which the capacity usage is accumulated.

### IsSvcTerrOnlyLimit

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Applies this work capacity limit to the entire service territory.
- **Default value:** false

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### LimitationPercentage

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort
- **Description:** If the `LimitationUnits` is `Percentage` this value is copied from the `LimitationValue` field of the WorkCapacityLimit object.

### LimitationUnits

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Defines whether the limitation for the workstream in the service territory is in hours or as a percentage of all the available hours for all the workstreams for which limitations exist in the service territory on a specific day.
- **Possible values:**
  - **Hours** (default)
  - **Percentage**
- **Default value:** Hours

### LimitationValue

- **Type:** double
- **Properties:** Create, Filter, Sort
- **Description:** The `LimitationValue` depends on the LimitationUnit. If the `LimitationUnit` is Hours the value is copied from `LimitationValue` in the WorkCapacityLimit object. If the `LimitationUnit` is Percentage, the percentage is calculated relative to the availability in the WorkCapacityAvailability object.

### OriginalLimit

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** If the limit value is changed after the work capacity usage was created, this parameter is the original value.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** ID of the owner of this object.

This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the service territory of the work capacity workstream for which usage is accumulated.

This field is a relationship field.
- **Relationship name:** ServiceTerritory
- **Relationship type:** relationship
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort
- **Description:** Start date of the time period for which the capacity usage is accumulated.

### SvcApptField

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Work-specific criteria used to define the capacity limit for the workstream.
- **Possible values:**
  - **ServiceAppointment.AccountId**
  - **ServiceAppointment.ActualDuration** — Actual duration (in minutes)
  - **ServiceAppointment.Duration** — Duration
  - **ServiceAppointment.DurationInMinutes**
  - **ServiceAppointment.FSL__Appointment_Grade__c**
  - **ServiceAppointment.FSL__Auto_Schedule__c**
  - **ServiceAppointment.FSL__Duration_In_Minutes__c** — Scheduled duration
  - **ServiceAppointment.FSL__Emergency__c**
  - **ServiceAppointment.FSL__GanttColor__c**
  - **ServiceAppointment.FSL__GanttLabel__c**
  - **ServiceAppointment.FSL__InJeopardyReason__c**
  - **ServiceAppointment.FSL__InJeopardy__c**
  - **ServiceAppointment.FSL__IsFillInCandidate__c**
  - **ServiceAppointment.FSL__IsMultiDay__c**
  - **ServiceAppointment.FSL__Last_Updated_Epoch__c**
  - **ServiceAppointment.FSL__MDS_Calculated_length__c** — Multiday work calculated length
  - **ServiceAppointment.FSL__Pinned__c**
  - **ServiceAppointment.FSL__Prevent_Geocoding_For_Chatter_Actions__c**
  - **ServiceAppointment.FSL__Related_Service__c**
  - **ServiceAppointment.FSL__Same_Day__c**
  - **ServiceAppointment.FSL__Same_Resource__c**
  - **ServiceAppointment.FSL__Schedule_Mode__c**
  - **ServiceAppointment.FSL__Schedule_over_lower_priority_appointment__c**
  - **ServiceAppointment.FSL__Scheduling_Policy_Used__c**
  - **ServiceAppointment.FSL__Time_Dependency__c**
  - **ServiceAppointment.FSL__UpdatedByOptimization__c**
  - **ServiceAppointment.FSL__Use_Async_Logic__c**
  - **ServiceAppointment.FSL__Virtual_Service_For_Chatter_Action__c**
  - **ServiceAppointment.IsOffsiteAppointment**
  - **ServiceAppointment.Subject**
  - **ServiceAppointment.WorkTypeId** — Work Type ID

### SvcApptFieldValDplyNm

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Workstream display name of `SvcApptFieldValue`.

### SvcApptFieldValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Value of `SvcApptField`, the work-specific criteria of the capacity limit.

### TimeConsumedInHours

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Time consumed in hours by the workstream in the service territory for the defined period. This value is calculated by dividing `TimeConsumedInMinutes` by 60.

### TimeConsumedInMinutes

- **Type:** double
- **Properties:** Create, Filter, Sort
- **Description:** Time consumed in minutes by the workstream in the service territory for the defined period.

### TimePeriod

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** Duration for defining the capacity limitation on the workstream in the service territory.
- **Possible values:**
  - **Day** (default)
- **Default value:** Day

### WcuUniqueField1

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Read-only. Auto populated, unique identifying number.

### WcuUniqueField2

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Read-only. Auto populated, unique identifying number.

### WorkCapacityUsageNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Read-only. Auto populated, unique identifying number.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkCapacityUsageFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkCapacityUsageShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

