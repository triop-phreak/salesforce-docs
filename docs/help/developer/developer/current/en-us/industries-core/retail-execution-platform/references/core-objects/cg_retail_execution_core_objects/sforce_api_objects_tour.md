---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b1a2def33af43f794d1fb3a02331d9e9f42d296dd937a0d7bfa91f0e459a743
title: Tour
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_tour.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_tour.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab683577bac7679099193224008289cbd65e62cf44c9c33199440147f3129ef7
products:
  - Consumer Goods
---
# Tour

Each row details an operational trip, including driver, start and end times, visit and vehicle details. This object tracks executable tours, driver accountability, vehicle condition, and operational efficiency by comparing planned versus actual data.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivityDurationType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The measurement type for the duration of the activity.

Possible values are:

-   `Hour`
-   `Minute`

### ActualEndDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The actual end date and time of the tour.

### ActualStartDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The actual start date and time of the tour.

### AreStartTourActvCmpl

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the start of the day activities were completed.

### AreVehicleDtlRvwAtEnd

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the vehicle details were reviewed at the end of the tour.

### AreVehicleDtlRvwAtStart

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the vehicle details were reviewed at the start of the tour.

### AssigneeId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The user assigned to the tour.

This is a polymorphic relationship field.

**Relationship Name:** Assignee

**Relationship Type:** Lookup

**Refers To:** User

### CancellationNote

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The tour cancellation notes.

### CancellationReason

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the reason for tour cancellation.

### DefaultActivityDrtn

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The default activity duration for tours created from the tour template.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of the tour.

### EndLocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The location to end the tour.

This is a relationship field.

**Relationship Name:** EndLocation

**Relationship Type:** Lookup

**Refers To:** Location

### Information

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Additional information from the admin to the user.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit of the tour.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MotorVehicleId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The motor vehicle to use for the tour.

This is a relationship field.

**Relationship Name:** MotorVehicle

**Relationship Type:** Lookup

**Refers To:** Location

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the tour.

### OdometerReadingAtEnd

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The odometer reading at the end of the tour.

### OdometerReadingAtStart

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The odometer reading at the start of the tour.

### OdometerReadingRqmt

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies whether the user must capture the odometer reading at the start and end of the tour.

Possible values are:

-   `NotRequired`
-   `Optional`
-   `Required`

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PlannedEndDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The planned end date and time of the tour.

### PlannedStartDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The planned start date and time of the tour.

### PrimaryCargoUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The primary cargo unit of the vehicle for the tour.

This is a relationship field.

**Relationship Name:** PrimaryCargoUnit

**Relationship Type:** Lookup

**Refers To:** Location

### RouteId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The route associated with the tour.

This is a relationship field.

**Relationship Name:** Route

**Relationship Type:** Lookup

**Refers To:** Route

### SecondaryAssigneeId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The secondary user assigned to the tour.

This is a polymorphic relationship field.

**Relationship Name:** SecondaryAssignee

**Relationship Type:** Lookup

**Refers To:** User

### SecondaryCargoUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The secondary cargo unit of the vehicle for the tour.

This is a relationship field.

**Relationship Name:** SecondaryCargoUnit

**Relationship Type:** Lookup

**Refers To:** Location

### ShouldAllowEndDyTmTrkg

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether to allow end day time tracking.

### ShouldAllowStartDyTmTrkg

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether to allow start day time tracking.

### SourceSystemIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The identity of the external source application of the tour.

### StartLocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The location to start the tour.

This is a relationship field.

**Relationship Name:** StartLocation

**Relationship Type:** Lookup

**Refers To:** Location

### TourStatus

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the current status of the tour.

Possible values are:

-   `Canceled`
-   `Completed`
-   `Initial`
-   `Open`
-   `Running`

### TourTemplateId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The tour template that defines the tour characteristics.

This is a relationship field.

**Relationship Name:** TourTemplate

**Relationship Type:** Lookup

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

### VehicleReasonTypeAtEnd

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the reason when the vehicle isn't in good condition at the end of the tour.

### VehicleReasonTypeAtStart

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the reason when the vehicle isn't in good condition at the start of the tour.

### VehicleStatusAtEnd

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Indicates whether the vehicle is in good condition at the end of the tour.

Possible values are:

-   `Compliant`
-   `NonCompliant`

### VehicleStatusAtStart

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Indicates whether the vehicle is in good condition to start the tour.

Possible values are:

-   `Compliant`
-   `NonCompliant`

### VehicleStatusUpdateRqmt

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies whether the user is required to update the vehicle status and provide the reason if the vehicle isn't in good condition.

Possible values are:

-   `NotRequired`
-   `OnlyStatusRqr`
-   `StatusReasonRqr`

### VehicleType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the vehicle and cargo units to use for the tour.

Possible values are:

-   `No`
-   `TrkCrgUnits`
-   `TrkPrimCrg`
-   `Truck`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[TourHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[TourOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[TourShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
