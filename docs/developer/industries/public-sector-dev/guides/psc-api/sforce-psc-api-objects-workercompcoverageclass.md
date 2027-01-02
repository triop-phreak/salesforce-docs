---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 236fcccff3106d4e4acd17d0f6916cb9b6ed97a23e9387c018b7fcc8e2dab429
title: WorkerCompCoverageClass
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-psc-api-objects-workercompcoverageclass.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-psc-api-objects-workercompcoverageclass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22e84ab54ba486923864f5721c794aa78757e738b9fe972ab5fbe55c0e23fa5f
products:
  - Public Sector
---

# WorkerCompCoverageClass

Represents the compensation coverage class that a worker belongs to. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

To access this object on your Public Sector org, Benefit Disbursement must be enabled and you must have the Benefit Disbursement Access permission set or the Benefit Disbursement permission set license.

## Fields

### InsurancePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The insurance policy that covers this compensation coverage class.

    This field is a relationship field.

-   **Relationship Name**: InsurancePolicy
-   **Relationship Type**: Lookup
-   **Refers To**: InsurancePolicy

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the compensation coverage class.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the record owner.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Premium

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The premium for the insurance policy that covers this compensation coverage class.

### TotalExposure

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The payroll that the employees of this compensation coverage class belong to.

### WorkerClass

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code that represents the compensation class of the employees.
-   **Possible values**:

    -   `1701 Abrasive Wheel Mfg. & Drivers`
    -   `1748 Abrasive Wheel Mfg. & Drivers`
    -   `1860 Abrasive Paper or Cloth Preparation`

### WorkerCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of employees in this compensation coverage class.

### WorkerLocationId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The location where the worker is employed.

    This field is a relationship field.

-   **Relationship Name**: WorkerLocation
-   **Relationship Type**: Lookup
-   **Refers To**: AssociatedLocation

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [WorkerCompCoverageClassFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [WorkerCompCoverageClassHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [WorkerCompCoverageClassOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [WorkerCompCoverageClassShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

