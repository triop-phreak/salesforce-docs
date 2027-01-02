---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d50b691d628108a18df9d13ff87cc2a4d82f6ed2fdc6d0a74bb364362f0605f0
title: DonorGiftConceptOpportunity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/standard-objects/fundraising-api-objects-donorgiftconceptopportunity.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/fundraising-api-objects-donorgiftconceptopportunity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4889507ff897ea7223b8d88498527c0a706cf4b9139ce0dbbb98a42c049679bc
products:
  - Nonprofit
---

# DonorGiftConceptOpportunity

The junction between a Donor Gift Concept and an Opportunity. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DonorGiftConceptId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The donor gift concept associated with this donor gift concept opportunity.

  This field is a relationship field.

- **Relationship Name**: DonorGiftConcept
- **Relationship Type**: Master-detail
- **Refers To**: DonorGiftConcept (the master object)

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the donor gift concept opportunity.

### OpportunityAmount

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: The estimated total gift amount of the associated opportunity. Read-only field that is derived from the opportunity amount.

### OpportunityCloseDate

- **Type**: date
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The date when the associated opportunity is expected to close. Read-only field that is derived from the opportunity close date.

### OpportunityId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The opportunity associated with the donor gift concept.

  This field is a relationship field and unique within your organization.

- **Relationship Name**: Opportunity
- **Refers To**: Opportunity

### OpportunityStageName

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The stage of the associated opportunity. Read-only field that is derived from the opportunity stage name.
- **Possible values**:

  - `Closed Lost`
  - `Closed Won`
  - `Id. Decision Makers`
  - `Needs Analysis`
  - `Negotiation/Review`
  - `Perception Analysis`
  - `Proposal/Price Quote`
  - `Prospecting`
  - `Qualification`
  - `Value Proposition`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DonorGiftConceptOpportunityChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [DonorGiftConceptOpportunityFeed](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [DonorGiftConceptOpportunityHistory](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/npc_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
