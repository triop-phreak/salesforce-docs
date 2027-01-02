---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f443f8f877d3f5c4165019903451df3d8e0830de0d7566fd6da1587bbd6c3e1
title: PublicationMngEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-publicationmngevent.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationmngevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 519be2097e192dd82d4dcf1eb0f134c6783e0a4a56a1ad15e60dfdf75bbf0d12
products:
  - Education
---



# PublicationMngEvent

Represents a junction between a publication and a managed event, such as a conference or congress where the work is presented. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in Life Sciences Cloud with the Life Sciences Cloud for Customer Engagement add-on license and the Life Sciences Customer Engagement managed package.

## Fields

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### ManagedEventId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The managed event related to the publication managed event.

  This field is a relationship field.

- **Relationship Name**: ManagedEvent
- **Relationship Type**: Lookup
- **Refers To**: MngEvent

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the publication managed event.

### PublicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The publication related to the publication managed event.

  This field is a relationship field.

- **Relationship Name**: Publication
- **Relationship Type**: Master-detail
- **Refers To**: Publication (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PublicationMngEventChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PublicationMngEventFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PublicationMngEventHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
