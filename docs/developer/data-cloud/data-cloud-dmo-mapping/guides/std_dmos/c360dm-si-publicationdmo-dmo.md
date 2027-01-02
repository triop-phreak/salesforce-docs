---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67544673b362e81a7fee3614ee52d788bf8d88d1d9b9418b1ced1d07e5710c9b
title: Publication DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-publicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52e8211b507e4c7401fe632a497d2f380f2b9530e9a9713988fbbe6cb7a7fa14
products:
  - Data 360
---
# Publication DMO

Represents a research publication in any format, such as a journal article, book, conference paper, dataset, patent, or software. Centralizes research outputs, citations, impact metrics, and their relationships to funding sources, projects, and contributors.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PublicationDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PublisherId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PublicationVenueId** has a FOREIGNKEY relationship with the [Publication Venue DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationvenuedmo-dmo.md) `Id` field.


## Fields

- [AbstractText](#abstracttext)
- [AbstractUrl](#abstracturl)
- [BlogCitationCount](#blogcitationcount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CitationCount](#citationcount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalObjectIdentifier](#digitalobjectidentifier)
- [ExternalIdentifier](#externalidentifier)
- [FacebookPostCount](#facebookpostcount)
- [Id](#id)
- [ImpactFactorNumber](#impactfactornumber)
- [InternalOrganizationId](#internalorganizationid)
- [IsbnCode](#isbncode)
- [IsPeerReviewed](#ispeerreviewed)
- [IssueNumber](#issuenumber)
- [KeywordsList](#keywordslist)
- [KQ_Id](#kq_id)
- [KQ_PublicationVenueId](#kq_publicationvenueid)
- [KQ_PublisherId](#kq_publisherid)
- [LinkedInPostCount](#linkedinpostcount)
- [ListingPlatformName](#listingplatformname)
- [OpenAccessLevelType](#openaccessleveltype)
- [OriginalSourceName](#originalsourcename)
- [PageRangeText](#pagerangetext)
- [PublicationName](#publicationname)
- [PublicationType](#publicationtype)
- [PublicationUrl](#publicationurl)
- [PublicationVenueId](#publicationvenueid)
- [PublishedDate](#publisheddate)
- [PublisherId](#publisherid)
- [ResearchCode](#researchcode)
- [ResearchFieldName](#researchfieldname)
- [RetweetCount](#retweetcount)
- [ShortTitleName](#shorttitlename)
- [Status](#status)
- [SummaryText](#summarytext)
- [TitleName](#titlename)
- [TweetCount](#tweetcount)
- [VolumeNumber](#volumenumber)

### AbstractText

- **Field API Name:** `std__AbstractText__c`
- **Data Type:** TEXT
- **Description:** The abstract text that summarizes the publication's purpose, methods, results, and conclusions.

### AbstractUrl

- **Field API Name:** `std__AbstractUrl__c`
- **Data Type:** URL
- **Description:** The web link to the publication's abstract page.

### BlogCitationCount

- **Field API Name:** `std__BlogCitationCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of blog posts that discuss or cite the publication.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CitationCount

- **Field API Name:** `std__CitationCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of times that the publication has been cited by other scholarly works.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalObjectIdentifier

- **Field API Name:** `std__DigitalObjectIdentifier__c`
- **Data Type:** TEXT
- **Description:** The persistent standardized code that uniquely identifies the publication across databases.

### ExternalIdentifier

- **Field API Name:** `std__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the publication in an external database, such as a PubMed ID, arXiv ID, or clinical trial registry number.

### FacebookPostCount

- **Field API Name:** `std__FacebookPostCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of Facebook posts that mention the publication.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### ImpactFactorNumber

- **Field API Name:** `std__ImpactFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The measure of the publication's influence.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsbnCode

- **Field API Name:** `std__IsbnCode__c`
- **Data Type:** TEXT
- **Description:** The International Standard Book Number that identifies the publication as a book or book chapter.

### IsPeerReviewed

- **Field API Name:** `std__IsPeerReviewed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the publication is formally peer reviewed before publication (true) or not (false).

### IssueNumber

- **Field API Name:** `std__IssueNumber__c`
- **Data Type:** TEXT
- **Description:** The issue number of the journal in which the publication appears.

### KeywordsList

- **Field API Name:** `std__KeywordsList__c`
- **Data Type:** TEXT
- **Description:** The author-assigned keywords or subject terms that describe the publication's topics.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_PublicationVenueId

- **Field API Name:** `std__KQ_PublicationVenueId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_PublisherId

- **Field API Name:** `std__KQ_PublisherId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LinkedInPostCount

- **Field API Name:** `std__LinkedInPostCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of LinkedIn posts that mention the publication.

### ListingPlatformName

- **Field API Name:** `std__ListingPlatformName__c`
- **Data Type:** TEXT
- **Description:** Specifies the platforms where the publication is listed.

### OpenAccessLevelType

- **Field API Name:** `std__OpenAccessLevelType__c`
- **Data Type:** TEXT
- **Description:** Specifies the open access level of the publication.

### OriginalSourceName

- **Field API Name:** `std__OriginalSourceName__c`
- **Data Type:** TEXT
- **Description:** The name of the original source for the publication.

### PageRangeText

- **Field API Name:** `std__PageRangeText__c`
- **Data Type:** TEXT
- **Description:** The start and end pages of the publication within its journal or book.

### PublicationName

- **Field API Name:** `std__PublicationName__c`
- **Data Type:** TEXT
- **Description:** The name of the publication.

### PublicationType

- **Field API Name:** `std__PublicationType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the publication, such as an article, book, or conference paper.

### PublicationUrl

- **Field API Name:** `std__PublicationUrl__c`
- **Data Type:** URL
- **Description:** The direct web link to the full text of the publication.

### PublicationVenueId

- **Field API Name:** `std__PublicationVenueId__c`
- **Data Type:** TEXT
- **Description:** The publication venue associated with the publication.

### PublishedDate

- **Field API Name:** `std__PublishedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the publication becomes publicly available.

### PublisherId

- **Field API Name:** `std__PublisherId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the publication as its publisher.

### ResearchCode

- **Field API Name:** `std__ResearchCode__c`
- **Data Type:** TEXT
- **Description:** The research classification code of the publication, such as a therapeutic area, disease category, or institutional research theme.

### ResearchFieldName

- **Field API Name:** `std__ResearchFieldName__c`
- **Data Type:** TEXT
- **Description:** Specifies the high-level discipline or domain of the publication.

### RetweetCount

- **Field API Name:** `std__RetweetCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of times the publication has been retweeted.

### ShortTitleName

- **Field API Name:** `std__ShortTitleName__c`
- **Data Type:** TEXT
- **Description:** The abbreviated version of the publication's title.

### Status

- **Field API Name:** `std__Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the lifecycle stage of the publication.

### SummaryText

- **Field API Name:** `std__SummaryText__c`
- **Data Type:** TEXT
- **Description:** The plain-language summary that explains the publication for general audiences.

### TitleName

- **Field API Name:** `std__TitleName__c`
- **Data Type:** TEXT
- **Description:** The full official title of the publication as published.

### TweetCount

- **Field API Name:** `std__TweetCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of times the publication has been mentioned in a tweet.

### VolumeNumber

- **Field API Name:** `std__VolumeNumber__c`
- **Data Type:** TEXT
- **Description:** The volume number of the journal in which the publication appears.
