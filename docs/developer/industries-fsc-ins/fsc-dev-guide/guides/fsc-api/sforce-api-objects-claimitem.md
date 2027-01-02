---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad5e3a96af4d382597202aedbf3ad08439e8bacadcf46fe4e158a293af25c511
title: ClaimItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimitem.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00ecd5bebcdb08a42f2159f5faf6a75f7048a8bc04c3ae74c1f095633e3a07a3
products:
  - Financial Services
---

# ClaimItem

Represents claim items (such as collision damage, roadside assistance, rental care) and their coverage details. This object is available in API version 47.0 and later.

## Supported Calls

create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()

## Fields

### Category

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the category of the claim item. This field is available from API version 51.0 and later.
- **Possible values**:

  - `Damaged Property`
  - `Involved Injury`

### ClaimId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The parent claim that includes this claim item.

### ClaimInstanceIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A unique identifier for the claim item instance. This field is available from API version 65.0 and later.

### ClaimParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The claim participant associated with the claim item. This field is available from API version 51.0 and later.

### CurrentAddress

- **Type**: address
- **Properties**: Filter, Nillable
- **Description**: The location of the claim item. This field is available from API version 51.0 and later.

  This is a compound field of type Address and combines these fields: City, Country, GeocodeAccuracy, Latitude, Longitude, PostalCode, State, and Street. For more information, see [Address Compound Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/compound_fields_address.htm).

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the claim item.

### InsurancePolicyAssetId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The insurance policy asset associated with the claim item. This field is available from API version 51.0 and later.

### InsurancePolicyCoverageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the coverage that covers this claim item.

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
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the item that’s included in the claim.

### ProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product that's associated with the claim item. This field is available from API version 65.0 and later.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

- [ClaimItemChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 63.0 and later.

- [ClaimItemFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ClaimItemHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
