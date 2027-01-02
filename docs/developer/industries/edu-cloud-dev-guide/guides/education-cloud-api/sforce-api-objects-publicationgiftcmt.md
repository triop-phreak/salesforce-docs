---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4496549021e038fde767dbf82e9bffb16ecf3a64dcbc36674590f9bd218e1d04
title: PublicationGiftCmt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-publicationgiftcmt.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationgiftcmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a50e0774d240104166dd0260cc15dcb07d92e6034d00b077605da375b70aa4b2
products:
  - Education
---

# PublicationGiftCmt

Represents a junction between a publication and a gift commitment that contributes to the funding of the underlying research. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in Education Cloud with the Fundraising Access license enabled and the Fundraising User system permission assigned to users.

## Fields

### GiftCommitmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The gift commitment related to the publication gift commitment.

  This field is a relationship field.

- **Relationship Name**: GiftCommitment
- **Relationship Type**: Lookup
- **Refers To**: GiftCommitment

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
- **Description**: The name of the publication gift commitment.

### PublicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The publication related to the publication gift commitment.

  This field is a relationship field.

- **Relationship Name**: Publication
- **Relationship Type**: Master-detail
- **Refers To**: Publication (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PublicationGiftCmtChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PublicationGiftCmtFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PublicationGiftCmtHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
