---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53e1b040bed830a3e3f2a7c8af361a9af36233bcceb70e14cfb48a278e854a7a
title: PublicationVenue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-publicationvenue.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationvenue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ca6a7c46a0bc194cf1f37375d81010b5f336a3305839b21f3dd8892be186faf
products:
  - Education
---



# PublicationVenue

Represents the venue in which a work is officially published. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in Education Cloud or in Life Sciences Cloud with the Life Sciences Cloud for Customer Engagement add-on license and the Life Sciences Customer Engagement managed package.

## Fields

### ArticleProcessingCharge

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The fee charged to authors for open access publication in the publication venue.

### CountryOfPublication

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the country or territory where the publication venue is registered or published.

### ElectronicIssn

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The International Standard Serial Number of the electronic version of the publication venue.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the publication venue ceases publication.

### ExternalIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The identifier of the publication venue in an external system.

### HasPeerReview

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the publication venue uses a peer review process to evaluate submissions (true) or not (false).

### ImpactFactor

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The measure of the publication venue's influence.

### IsPredatoryJournal

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the journal is identified as predatory or of questionable quality (true) or not (false).

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### LinkingIssn

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The linking ISSN (ISSN-L) that connects the different media versions of the publication venue.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The full official name of the publication venue.

### OpenAccessModel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the open access model of the publication venue.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The user who is the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PrimaryLanguage

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the primary language in which the publication venue is published.

### PrintIssn

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The International Standard Serial Number of the print version of the publication venue.

### PublicationFrequency

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies how often the publication venue publishes new issues.

### PublicationVenueType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of the publication venue.

### PublisherId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account related to the publication venue as its publisher.

  This field is a relationship field.

- **Relationship Name**: Publisher
- **Relationship Type**: Lookup
- **Refers To**: Account

### ResearchField

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Restricted picklist, Update
- **Description**: Specifies the disciplines or domains of the publication venue.

### ShortName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The abbreviated name of the publication venue.

### SourceSystemName

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the source system of the publication venue.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the publication venue begins publication.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the operational status of the publication venue.

### WebsiteUrl

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The website URL of the publication venue.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PublicationVenueChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PublicationVenueFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PublicationVenueHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [PublicationVenueShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
