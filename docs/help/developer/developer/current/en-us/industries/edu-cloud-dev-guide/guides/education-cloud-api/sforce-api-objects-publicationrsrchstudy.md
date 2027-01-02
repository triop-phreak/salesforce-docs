---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00274130abd243cbbdf194f779ef7a0eeb4d71a14ad891c01cf294bc1eb63350
title: PublicationRsrchStudy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-publicationrsrchstudy.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationrsrchstudy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 454036663f9fe7adf035259b8695a862a9bc933b424e0002d1932576f683959e
products:
  - Education
---



# PublicationRsrchStudy

Represents a junction between a publication and a research study. Each publication traces back to all of the studies that generate its data, and each study traces forward to all the publications that report its findings. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in Life Sciences Cloud with Site Management.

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
- **Description**: The name of the publication research study.

### PublicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The publication related to the publication research study.

  This field is a relationship field.

- **Relationship Name**: Publication
- **Relationship Type**: Master-detail
- **Refers To**: Publication (the master object)

### ResearchStudyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The research study related to the publication research study.

  This field is a relationship field.

- **Relationship Name**: ResearchStudy
- **Relationship Type**: Lookup
- **Refers To**: ResearchStudy

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PublicationRsrchStudyChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PublicationRsrchStudyFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PublicationRsrchStudyHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
