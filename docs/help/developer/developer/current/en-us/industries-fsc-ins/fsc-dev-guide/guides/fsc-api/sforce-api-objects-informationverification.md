---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f073e7b6838efe62efdd978b6ad95682359c5724e158c89563b9710f3c5de42a
title: InformationVerification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-informationverification.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-informationverification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e74ea70507d81855aedda43dda89f907d4ebb517cc083101d2d37fbb568c9b0
products:
  - Financial Services
---

# InformationVerification

Represents the details of the information verification initiated for an object. This object is available in API version 61.0 and later. Available with Digital Lending permission set.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssignedDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the information was assigned to the verifier for verification.

### Comments

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The verifier's comments to the information verified.

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the information verification was complete.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user referenced this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The most recent date when a user viewed this record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### Purpose

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the purpose of the information verification, such as collateral lien search or title search.
- **Possible values**:

  - `Collateral Lien Search`
  - `Collateral Ownership Check`
  - `Collateral Title Clearance`
  - `Collateral Valuation Verification`

### RelatedInformationVerfId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the related information verification record that this verification record is associated with.

  This field is a relationship field.

- **Relationship Name**: RelatedInformationVerf
- **Refers To**: InformationVerification

### Stage

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the stage of the information verification.
- **Possible values**:

  - `Approved`
  - `In progress`
  - `New`
  - `Rejected`

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the information verification was started.

### VerificationObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The object for which the information verification was initiated.

  This field is a polymorphic relationship field.

- **Relationship Name**: VerificationObject
- **Refers To**: ApplicationForm, PartyProfile

### VerificationParentObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The context for which the information verification was initiated.

  This field is a polymorphic relationship field.

- **Relationship Name**: VerificationParentObject
- **Refers To**: ApplicationForm, PartyProfile

### VerificationScope

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the scope of the information verification.

### VerifiedById

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The user or account who verified the information.

  This field is a polymorphic relationship field.

- **Relationship Name**: VerifiedBy
- **Refers To**: Account, User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InformationVerificationChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [InformationVerificationFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [InformationVerificationHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [InformationVerificationOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [InformationVerificationShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
