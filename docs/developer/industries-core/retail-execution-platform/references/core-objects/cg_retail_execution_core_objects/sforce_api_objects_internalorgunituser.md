---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eab3250ab9a42deadcc60446434f27db0150b5593702045439f85a68e2b4e9d6
title: InternalOrgUnitUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_internalorgunituser.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_internalorgunituser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf7c704ab11b1e520daa5ac451dd7a354882c20dd01ac4c9951e9b948073c1f3
products:
  - Consumer Goods
---
# InternalOrgUnitUser

Each row represents a relationship between an internal organization unit and a user to define their business unit, default templates, and work schedule.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CalendarStartTime

**Type:** time

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The starting time in the calendar.

### DefaultAccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The default account for the user.

This is a relationship field.

**Relationship Name:** DefaultAccount

**Relationship Type:** Lookup

**Refers To:** Account

### DefaultBluetoothDvcTyp

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the default external device to use on the mobile app.

Possible values are:

-   `Keyboard`
-   `Scanner`

### DefaultCalendarView

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the preferred calendar view.

Possible values are:

-   `DayWithMap`
-   `Week`

### DefaultVisitSpecificationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The default visit specification related to the user.

This is a relationship field.

**Relationship Name:** DefaultVisitSpecification

**Relationship Type:** Lookup

**Refers To:** VisitSpec

### DistanceUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The unit of measurement for distance.

Possible values are:

-   `Kilometers`
-   `Miles`

### ImageCaptureSize

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the size of the image that is captured on the mobile app.

Possible values are:

-   `ExtraLarge`
-   `Large`
-   `Medium`
-   `Small`

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The related Internal Organization Unit.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsDefaultInternalOrgUnit

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if the Internal Organization Unit is the primary Internal Organization Unit for the user.

### IsDfltMobIntrOrgUnit

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if the Internal Organization Unit is mobility relevant.

### LandingPage

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the mobile app landing page for the user.

Possible values are:

-   `MainMenu`
-   `StoreCockpit`
-   `UserCockpit`

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### OperatingHoursId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The operating hours for the user.

This is a relationship field.

**Relationship Name:** OperatingHours

**Relationship Type:** Lookup

**Refers To:** OperatingHours

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ShouldShowFriday

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether Friday is shown in the calendar.

### ShouldShowMonday

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether Monday is shown in the calendar.

### ShouldShowRoutesOnMap

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether routes between locations are shown on the map.

### ShouldShowSaturday

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether Saturday is shown in the calendar.

### ShouldShowSunday

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether Sunday is shown in the calendar.

### ShouldShowThursday

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether Thursday is shown in the calendar.

### ShouldShowTrafficInMap

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether real time traffic information is shown on the map.

### ShouldShowTuesday

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether Tuesday is shown in the calendar.

### ShouldShowVstTmInAgenda

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the visit time is shown in the Visits For Today Card and the daily calendar view.

### ShouldShowWednesday

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether Wednesday is shown in the calendar.

### ShouldShowWkNbrInCal

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the week numbers are shown in the calendar view.

### UserId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The related user.

This is a relationship field.

**Relationship Name:** User

**Relationship Type:** Lookup

**Refers To:** User

### UserRole

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** Specifies the user role.

Possible values are:

-   `HybridUser`
-   `RetailUser`
-   `SalesRep`
-   `Supervisor`
-   `TourUser`

### VstStsFltrOpt

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the visit status to filter and show visits on the calendar.

Possible values are:

-   `All`
-   `Open`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[InternalOrgUnitUserHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[InternalOrgUnitUserOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[InternalOrgUnitUserShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
