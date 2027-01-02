---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d16f8d3bb0cdedf08d8000b9155e716c7a5fca158235821deb585fa250addfc
title: CareFacilityBed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-carefacilitybed.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-carefacilitybed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6c0f1b66d3cafb0c00f7dd47061e437aed543e748124bcd20b106a259bb40bc
products:
  - Health
---

# CareFacilityBed

Represents information related to different bed types at a facility with associated care programs and products. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AvailableBedCapacity

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the available bed capacity of an associated service at a facility.

### BedTypeCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Represents the type of bed associated with a facility.

    This field is a relationship field.

-   **Relationship Name**: BedTypeCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSetBundle

### HealthcareFacilityId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Represents the associated Healthcare Facility.

    This field is a relationship field.

-   **Relationship Name**: HealthcareFacility
-   **Relationship Type**: Lookup
-   **Refers To**: HealthcareFacility

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the care facility bed.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ReferenceRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the reference record of the object that is associated with a bed in a facility.

    This field is a polymorphic relationship field.

-   **Relationship Name**: ReferenceRecord
-   **Relationship Type**: Lookup
-   **Refers To**: CareProgram, CareProgramProduct, Product

### TotalBedCapacity

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Represents the total bed capacity of an associated service at a facility.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CareFacilityBedChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

    - : Change events are available for the object.

- [CareFacilityBedFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CareFacilityBedHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CareFacilityBedOwnerSharingRule](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

    - : Sharing rules are available for the object.

- [CareFacilityBedShare](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

    - : Sharing is available for the object.

