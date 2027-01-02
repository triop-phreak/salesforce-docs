---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 32026fd1666e0e9ef54749ada41c32765c307ac572a5e03ee7ba635be9cf0318
title: DonorGiftConcept
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/fundraising-api-objects-donorgiftconcept.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-donorgiftconcept.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e12adb0ef033f40e59ab9b16bb593efa25bed1501fba842dd34acb8ab7503403
products:
  - Nonprofit
---

# DonorGiftConcept

The initial idea or proposal for a gift, including the donor’s intent and preliminary purpose. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if the Fundraising Access license is enabled and the Fundraising User system permission is assigned to users.

## Fields

### CaseId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The case associated with the gift concept record.

  This field is a relationship field.

- **Relationship Name**: Case
- **Refers To**: Case

### ConceptPriority

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The level of a proposed gift's importance to the donor or institution relative to other proposed gifts.

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A contact for the gift concept.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Refers To**: Contact

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: A description of the gift concept.

### DonorCommitmentLikelihood

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: An estimate of the likelihood the donor commits to the gift concept.

### DonorId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The donor associated with the gift concept.

  This field is a relationship field.

- **Relationship Name**: Donor
- **Refers To**: Account

### DonorPriorityRank

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The donor's rank of a gift concept among other potential gifts the donor is considering.

### EstimatedGiftValue

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: An estimate of a proposed gift's potential value, based on preliminary discussions with the donor.

### ExpectedEndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**:

### ExpectedStartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The expected end date for formalizing the gift concept.

### GiftAgreementId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A gift agreement record associated with the gift concept, used to track its progression from concept to commitment.

  This field is a relationship field.

- **Relationship Name**: GiftAgreement
- **Refers To**: GiftAgreement

### InstitutionPriorityRank

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Your institution's rank of a gift concept's importance to its fundraising strategy.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**:

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**:

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The ID of the gift concept record.

### OpportunityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Opportunity records associated with the gift concept, used to track its progression from concept to commitment.

  This field is a relationship field.

- **Relationship Name**: Opportunity
- **Refers To**: Opportunity

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**:

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### SequenceNumber

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: A gift concept's position in a sequence of proposals for the donor.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The status of the gift concept.
- **Possible values**:

  - `Concept Approved`
  - `In Discussion`
  - `In Review`
  - `Pending Approval`
  - `Planning`

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The title of the gift concept.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of the gift concept.
- **Possible values**:

  - `Capital Campaign Concept`
  - `In Development`
  - `Major Gift Concept`
  - `Other Gift Concept`
  - `Planned Gift Concept`
  - `Program and Support Gift Concept`
  - `Specialized Gift Concept`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DonorGiftConceptChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [DonorGiftConceptFeed](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [DonorGiftConceptHistory](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [DonorGiftConceptOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_ownersharingrule.htm)

  - : Sharing rules are available for the object.

- [DonorGiftConceptShare](https://developer.salesforce.com/docs/atlas.en-us.258.0.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_share.htm)

  - : Sharing is available for the object.
