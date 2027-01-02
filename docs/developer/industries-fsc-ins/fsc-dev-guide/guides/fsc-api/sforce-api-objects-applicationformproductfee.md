---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da59d143198d724318268497a7c0e96c3bea28555867220d4fcd7e7e7cb5660b
title: ApplicationFormProductFee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-applicationformproductfee.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-applicationformproductfee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8414f3cfcd19df66c12988a46c613040d51047fcc45e624b30eea74be96f2bb2
products:
  - Financial Services
---

# ApplicationFormProductFee

Represents the fees associated with an application form. This object is available in API version 61.0 and later. Available with Digital Lending permission set.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ApplicationFormProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The product that’s being applied for in the application.

  This field is a relationship field.

- **Relationship Name**: ApplicationFormProduct
- **Relationship Type**: Master-detail
- **Refers To**: ApplicationFormProduct (the master object)

### ApplicationFormProductProposalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product proposal with which the fee is associated.

  This field is a relationship field.

- **Relationship Name**: ApplicationFormProductProposal
- **Relationship Type**: Lookup
- **Refers To**: ApplicationFormProductProposal

### FeeAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The fee amount that's paid by the applicant.

### FeeType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of fee paid by an applicant.
- **Possible values**:

  - `Closing Fee`
  - `Origination Fee`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp for when the current user last viewed this record.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the application form product fee record.

### ProductFeeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The base fee associated to the product.

  This field is a relationship field.

- **Relationship Name**: ProductFee
- **Relationship Type**: Lookup
- **Refers To**: ProductFee

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ApplicationFormProductFeeChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [ApplicationFormProductFeeFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [ApplicationFormProductFeeHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
