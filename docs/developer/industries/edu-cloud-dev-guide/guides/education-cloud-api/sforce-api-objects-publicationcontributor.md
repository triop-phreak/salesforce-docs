---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c63f4d9aae5a54c46596a13287ba34e140fa75ac6babe696ecd5d8cccb66bf4
title: PublicationContributor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-publicationcontributor.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationcontributor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 617a638f5c228621584566c70720586e11c4f62d0087b93158a52a81a036cf82
products:
  - Education
---



# PublicationContributor

Represents a junction between a publication and a contributor, capturing authorship details such as the contributor's sequence, role, and affiliation. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in Education Cloud or in Life Sciences Cloud with the Life Sciences Cloud for Customer Engagement add-on license and the Life Sciences Customer Engagement managed package.

## Fields

### AccountId

- **Type**: reference
- **Properties**: Nillable
- **Description**: The account related to the publication contributor. Read-only field that's populated when the contributor is an account.

  This field is a relationship field.

- **Relationship Name**: Account
- **Refers To**: Account

### AuthorSequence

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The position of the contributor in the author list of the publication.

### ContactId

- **Type**: reference
- **Properties**: Nillable
- **Description**: The contact related to the publication contributor. Read-only field that's populated when the contributor is a contact.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Refers To**: Contact

### ContributorId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The person or organization related to the publication contributor.

  This field is a polymorphic relationship field.

- **Relationship Name**: Contributor
- **Relationship Type**: Lookup
- **Refers To**: Account, Contact, HealthcareProvider, Individual, User

### ContributorRole

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the role of the contributor in creating the publication.

### HealthcareProviderId

- **Type**: reference
- **Properties**: Nillable
- **Description**: The healthcare provider related to the publication contributor. Read-only field that's populated when the contributor is a healthcare provider.

  This field is a relationship field.

- **Relationship Name**: HealthcareProvider
- **Refers To**: HealthcareProvider

### IndividualId

- **Type**: reference
- **Properties**: Nillable
- **Description**: The individual related to the publication contributor. Read-only field that's populated when the contributor is an individual.

  This field is a relationship field.

- **Relationship Name**: Individual
- **Refers To**: Individual

### IsEqualContribution

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the contributor is a co-first or co-lead author who contributes equally to the publication (true) or not (false).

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
- **Description**: The name of the publication contributor.

### PublicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The publication related to the publication contributor.

  This field is a relationship field.

- **Relationship Name**: Publication
- **Relationship Type**: Master-detail
- **Refers To**: Publication (the master object)

### UserId

- **Type**: reference
- **Properties**: Nillable
- **Description**: The user related to the publication contributor. Read-only field that's populated when the contributor is a user.

  This field is a relationship field.

- **Relationship Name**: User
- **Refers To**: User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PublicationContributorChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PublicationContributorFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PublicationContributorHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
