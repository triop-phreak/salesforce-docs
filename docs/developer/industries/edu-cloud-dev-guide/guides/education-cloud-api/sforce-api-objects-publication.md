---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 318e5bad395097d26d975868f8f3096434fa1398a31fcc3c9c21e4b0a1f5c8d8
title: Publication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-publication.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e86fae84be412767fde036930b9a3114640a4f7ff08608acd6e6e91357a28288
products:
  - Education
---



# Publication

Represents a research publication in any format, such as a journal article, book, conference paper, dataset, patent, or software. Centralizes research outputs, citations, impact metrics, and their relationships to funding sources, projects, and contributors. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available in Education Cloud or in Life Sciences Cloud with the Life Sciences Cloud for Customer Engagement add-on license and the Life Sciences Customer Engagement managed package.

## Fields

### AbstractText

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The abstract text that summarizes the publication's purpose, methods, results, and conclusions.

### AbstractUrl

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The web link to the publication's abstract page.

### BlogCitationCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of blog posts that discuss or cite the publication.

### CitationCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The total number of times that the publication has been cited by other scholarly works.

### DigitalObjectIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The persistent standardized code that uniquely identifies the publication across databases.

### ExternalIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The identifier of the publication in an external database, such as a PubMed ID, arXiv ID, or clinical trial registry number.

### FacebookPostCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of Facebook posts that mention the publication.

### ImpactFactor

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The measure of the publication's influence.

### IsPeerReviewed

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the publication is formally peer reviewed before publication (true) or not (false).

### Isbn

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The International Standard Book Number that identifies the publication as a book or book chapter.

### IssueNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The issue number in which the publication appears.

### Keywords

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The author-assigned keywords or subject terms that describe the publication's topics.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferencedDate` is not null, the user accessed this record or list view indirectly.

### LinkedInPostCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of LinkedIn posts that mention the publication.

### ListingPlatform

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: Specifies the platforms where the publication is listed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the publication.

### OpenAccessLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the open access level of the publication.

### OriginalSourceName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The free-text name of the source.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The user who is the owner of this record.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### PageRange

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start and end pages where the publication appears.

### PublicationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the type of the publication, such as an article, book, or conference paper.

### PublicationUrl

- **Type**: url
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The direct web link to the full text of the publication.

### PublicationVenueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The publication venue related to the publication.

  This field is a relationship field.

- **Relationship Name**: PublicationVenue
- **Relationship Type**: Lookup
- **Refers To**: PublicationVenue

### PublishedDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The date when the publication becomes publicly available.

### PublisherId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The account related to the publication as its publisher.

  This field is a relationship field.

- **Relationship Name**: Publisher
- **Relationship Type**: Lookup
- **Refers To**: Account

### ResearchCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The research classification code of the publication, such as a therapeutic area, disease category, or institutional research theme.

### ResearchField

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the high-level discipline or domain of the publication.

### RetweetCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of times the publication has been retweeted.

### ShortTitle

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The abbreviated version of the publication's title.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the lifecycle stage of the publication.

### Summary

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The plain-language summary that explains the publication for general audiences.

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The full official title of the publication as published.

### TweetCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of times the publication has been mentioned in a tweet.

### VolumeNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The volume number in which the publication appears.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PublicationChangeEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [PublicationFeed](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [PublicationHistory](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [PublicationShare](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
