---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6d8479a5196c09593d895f01d2f3986c50aef78ef7bad4016d0e7adcf988586
title: PublicationPtnrAgree
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-publicationptnragree.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationptnragree.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 882a11a405433cff6a32a5e38dd2293e093e9a9be1a99693ff3bc05c22e32853
products:
  - Education
---

# PublicationPtnrAgree

Represents a junction between a publication and a partnership agreement that governs the underlying research. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in Education Cloud.

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the publication partnership agreement.

### PartnershipAgreementId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The partnership agreement related to the publication partnership agreement.

  This field is a relationship field.

- **Relationship Name**: PartnershipAgreement
- **Relationship Type**: Lookup
- **Refers To**: PartnershipAgreement

### PublicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The publication related to the publication partnership agreement.

  This field is a relationship field.

- **Relationship Name**: Publication
- **Relationship Type**: Master-detail
- **Refers To**: Publication (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PublicationPtnrAgreeChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PublicationPtnrAgreeFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PublicationPtnrAgreeHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
