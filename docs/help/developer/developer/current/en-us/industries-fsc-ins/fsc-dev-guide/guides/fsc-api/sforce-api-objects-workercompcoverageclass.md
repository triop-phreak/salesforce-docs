---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a0c41e851f13378495915216426c23a89a29f5e4cfe750c37ce7a635fc2f25b
title: WorkerCompCoverageClass
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-workercompcoverageclass.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-workercompcoverageclass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc96bfffd35505a8157d76d8ab619334b085a60333eafa83a3424e656b54914d
products:
  - Financial Services
---

# WorkerCompCoverageClass

Represents the compensation coverage class that a worker belongs to. This object is available in API version 47.0 and later.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### InsurancePolicyCoverageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The coverages included in the insurance policy.

### InsurancePolicyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The insurance policy that covers this compensation coverage class.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the compensation coverage class.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the record owner.

### Premium

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The premium for the insurance policy that covers this compensation coverage class.

### TotalExposure

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The payroll that the employees of this compensation coverage class belong to.

### WorkerClass

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The code that represents the compensation class of the employees.
- **Possible values**:

  - `1701 Abrasive Wheel Mfg. & Drivers`
  - `1748 Abrasive Wheel Mfg. & Drivers`
  - `1860 Abrasive Paper or Cloth Preparation`

### WorkerCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of employees in this compensation coverage class.

### WorkerLocationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The location where the worker is employed.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [WorkerCompCoverageClassChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [WorkerCompCoverageClassFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [WorkerCompCoverageClassHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [WorkerCompCoverageClassOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [WorkerCompCoverageClassShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
