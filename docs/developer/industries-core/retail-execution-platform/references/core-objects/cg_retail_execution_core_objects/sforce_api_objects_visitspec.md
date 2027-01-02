---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b170b0b4a7fa7528a25612e09baac246d5a0afbb2fd85076e01bde7adb662c2
title: VisitSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_visitspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_visitspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21befb244d2f4df345b58ddf583cb8b3d4b7485cd90753038148a7dab415c82e
products:
  - Consumer Goods
---
# VisitSpec

Each row represents a standardized visit template, defining the user's workflow with operational rules, GPS validation, and display settings for visit execution. This object helps to standardize and control field operations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CpltGeofnChkTyp

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the geofencing validation type when the user completes a visit.

Possible values are:

-   `Error`
-   `None`
-   `Warning`

### CreationDeviceType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the device on which the visit specification is used to create visits.

Possible values are:

-   `Both`
-   `Laptop`
-   `Mobile`

### DefaultDrtn

**Type:** int

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The default duration of the visit in minutes.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of the visit specification.

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The display order of the visit specification.

### DistanceUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the unit of distance measurement.

Possible values are:

-   `Km`
-   `Miles`

### DurationType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The measurement type for the duration of the visit.

Possible values are:

-   `Hour`
-   `Minute`

### GeofenceDistance

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Maximum permissible distance (in kilometers) for geofencing validation at start-of-day, at end-of-day, or during a visit. The default value is 0.5 (500 meters).

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit associated with the visit specification.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsAccountRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the visit is account-related or account-independent. This field is required for creating account-independent visits.

### IsCnclRsnRqr

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MaximumPicCount

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The maximum number of pictures that a user can capture and attach to a visit.

### MobileDisplayColorType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the visit color in the calendar on mobile device.

### MobilityUserGuidanceType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the user guidance of the mobile user.

Possible values are:

-   `Delivery`
-   `Merchandizing`
-   `NonCustomer`
-   `Sales`

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the visit specification.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PromotionFindingLeadDays

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The future time range in days for finding planned promotions in a visit.

### ShouldAllowManualAsmt

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the user can manually add assessments to the visit.

### ShouldAllowVisitOverlap

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether to check for visit overlaps during visit creation.

### ShouldCaptureStartEndTime

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Capture Proceeding Time.

### ShouldConsidrMdseSectChk

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether a visit considers merchandising section in the questionnaire or not.

### ShouldDisplayPromotion

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether valid promotions for the customer are shown during the visit.

### ShouldHideTimeTracking

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether planned visit times can be updated. Used in mobile data sources for visit scheduling flexibility.

### ShouldIncludeHistPrdct

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies how historical products are included for surveys in a visit.

Possible values are:

-   `All`
-   `No`
-   `SameVisitSpec`

### ShouldTrkGeolc

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the user's GPS location is captured at key milestones during the visit.

### StartGeofnChkTyp

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the geofencing validation type when the user starts a visit.

Possible values are:

-   `Error`
-   `None`
-   `Warning`

### SyncTriggerOption

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies when to trigger the sync on the mobile app during a visit.

Possible values are:

-   `No`
-   `OnVstCmpl`
-   `OnVstCmplCncl`
-   `OnVstCncl`

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Specifies the business process of the record.

Possible values are:

-   `Retail`

### UserRoles

**Type:** multipicklist

**Properties:** Create, Filter, Nillable, Update

**Description:** Defines the user roles authorized to use this visit specification for creating a visit.

Possible values are:

-   `HybridUser`
-   `RetailUser`
-   `SalesRep`
-   `Supervisor`
-   `TourUser`

### ValidFrom

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

### ValidTo

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

### VisitCategory

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The category of the visit.

Possible values are:

-   `DeliveryVisit`
-   `Merchandising`
-   `Phone`
-   `Service`
-   `VanSales`
-   `Visit`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[VisitSpecHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[VisitSpecOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[VisitSpecShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
