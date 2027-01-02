---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68803b4f9eb31858e7d455757b6eff7c2694a88a63d640bc38458eaa2ee5ab94
title: ProducerPolicyAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-producerpolicyassignment.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-producerpolicyassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55b0f3b0ae96f541471ea709da38d6dbfea992f0ab125b2afe890c9454e38075
products:
  - Financial Services
---

# ProducerPolicyAssignment

A junction object that associates the Insurance Policy object with the Producer object. This object represents the producers who are managing the same insurance policy. This object is available in API version 47.0 and later. You see this object only if you have enabled the Let Multiple Producers Work on the Same Policy org pref.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### InsurancePolicyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The insurance policy that the producer is managing.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LineOfBusiness

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The producer's line of business.
- **Possible values**:

  - `Business Liability`
  - `Commercial Auto`
  - `Commercial Property`

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: An auto-generated number assigned to this record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the record owner.

### ProducerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of one of the producers who are working on the insurance policy.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [ProducerPolicyAssignmentChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [ProducerPolicyAssignmentFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ProducerPolicyAssignmentHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ProducerPolicyAssignmentOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [ProducerPolicyAssignmentShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
