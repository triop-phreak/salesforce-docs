---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0aafc5cafac155dd94587b3fcddcf0637aadaecc47a11e6ecd2bc14e6a0e960d
title: HealthcareFacility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-healthcarefacility.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-healthcarefacility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58dfa74dc2744f6e64df432afff525eb3bb49511ab107b02f36e04ecacaf289f
products:
  - Public Sector
---

# HealthcareFacility

Represents a healthcare facility and all its related details. These details may be physical, functional, geographic, or business details.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available if Provider Management is enabled in your org. To access the object, you need the Provider Management Access permission set or the Provider Management permission set license. Partner users need the Provider Management for Partner permission set or permission set license.

## Fields

### AccountId

-   **Type**: Master-detail reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: References the business account of the facility.
-   **Referenced Objects**:

    -   Account

### AvailabilityExceptions

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The times when the facility is not available. Only non-standard time-offs are recorded in this field.
-   **Examples**: Facility time off because of a natural disaster.

### FacilityTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The system-defined code that represents the type of the facility in terms of that functions performed.
-   **Referenced Objects**:

    -   CodeSetBundle

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the service facility.

### IsAlwaysOpen

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the facility is open during all hours.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LicensedBedCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of licensed beds the facility has.

    Available only if View Healthcare Details is enabled under Provider Management Settings.


### LocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: References the location record representing the facility’s geolocation.
-   **Referenced Objects**:

    -   Location

### LocationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the type of the facility in terms of its physical structure.
-   **Possible values**:

    -   `Building`
    -   `Facility`
    -   `House`
    -   `ICU Ward`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the healthcare facility record.

### ParentHealthcareFacilityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent facility that the facility is a part of.
-   **Examples**: The hospital that an ER wing is a part of.
-   **Referenced Objects**:

    -   HealthcareFacility

### SourceSystem

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The source system from where the record was brought into Salesforce.

### SourceSystemIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identifier of the record in its source system.

### SourceSystemModified

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when the record was last modified in its source system.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [HealthcareFacilityChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API version 59.0)

    - : Change events are available for the object.

- [HealthcareFacilityFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [HealthcareFacilityHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





