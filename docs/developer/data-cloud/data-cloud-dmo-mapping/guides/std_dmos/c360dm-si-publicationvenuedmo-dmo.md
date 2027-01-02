---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2dcca3f5ef25c57aeb24090877668a874b090111c32c23fde30384cba948d03
title: Publication Venue DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-publicationvenuedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationvenuedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d0b259382c74b4644909a6ccd0c6cd24c6f6a0136a9589fe1b2127726ab20a8
products:
  - Data 360
---
# Publication Venue DMO

Represents the venue in which a work is officially published, such as a journal, conference proceedings, or book series, including its identifiers, publisher, and publication metadata.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PublicationVenueDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PublisherId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [ArticleProcessingChargeAmt](#articleprocessingchargeamt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CountryOfPublicationName](#countryofpublicationname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ElectronicIssnCode](#electronicissncode)
- [EndDate](#enddate)
- [ExternalIdentifier](#externalidentifier)
- [HasPeerReview](#haspeerreview)
- [Id](#id)
- [ImpactFactorNumber](#impactfactornumber)
- [InternalOrganizationId](#internalorganizationid)
- [IsPredatoryJournal](#ispredatoryjournal)
- [KQ_Id](#kq_id)
- [KQ_PublisherId](#kq_publisherid)
- [LinkingIssnCode](#linkingissncode)
- [OpenAccessModelType](#openaccessmodeltype)
- [PrimaryLanguageName](#primarylanguagename)
- [PrintIssnCode](#printissncode)
- [PublicationFrequencyType](#publicationfrequencytype)
- [PublicationVenueName](#publicationvenuename)
- [PublicationVenueType](#publicationvenuetype)
- [PublisherId](#publisherid)
- [ResearchFieldName](#researchfieldname)
- [ShortName](#shortname)
- [SourceSystemName](#sourcesystemname)
- [StartDate](#startdate)
- [Status](#status)
- [WebsiteUrl](#websiteurl)

### ArticleProcessingChargeAmt

- **Field API Name:** `std__ArticleProcessingChargeAmt__c`
- **Data Type:** CURRENCY
- **Description:** The fee charged to authors for open access publication in the publication venue.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CountryOfPublicationName

- **Field API Name:** `std__CountryOfPublicationName__c`
- **Data Type:** TEXT
- **Description:** The country or territory where the publication venue is registered or published.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ElectronicIssnCode

- **Field API Name:** `std__ElectronicIssnCode__c`
- **Data Type:** TEXT
- **Description:** The International Standard Serial Number (ISSN) of the electronic version of the publication venue.

### EndDate

- **Field API Name:** `std__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the publication venue stops publication.

### ExternalIdentifier

- **Field API Name:** `std__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the publication venue in an external system.

### HasPeerReview

- **Field API Name:** `std__HasPeerReview__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the publication venue uses a peer review process to evaluate submissions (true) or not (false).

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### ImpactFactorNumber

- **Field API Name:** `std__ImpactFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The measure of the publication venue's influence.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPredatoryJournal

- **Field API Name:** `std__IsPredatoryJournal__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the journal is identified as predatory or of questionable quality (true) or not (false).

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_PublisherId

- **Field API Name:** `std__KQ_PublisherId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LinkingIssnCode

- **Field API Name:** `std__LinkingIssnCode__c`
- **Data Type:** TEXT
- **Description:** The linking International Standard Serial Number (ISSN) (ISSN-L) that connects the different media versions of the publication venue.

### OpenAccessModelType

- **Field API Name:** `std__OpenAccessModelType__c`
- **Data Type:** TEXT
- **Description:** Specifies the open access model of the publication venue.

### PrimaryLanguageName

- **Field API Name:** `std__PrimaryLanguageName__c`
- **Data Type:** TEXT
- **Description:** The primary language in which the publication venue is published.

### PrintIssnCode

- **Field API Name:** `std__PrintIssnCode__c`
- **Data Type:** TEXT
- **Description:** The International Standard Serial Number (ISSN) of the print version of the publication venue.

### PublicationFrequencyType

- **Field API Name:** `std__PublicationFrequencyType__c`
- **Data Type:** TEXT
- **Description:** Specifies how often the publication venue publishes new issues.

### PublicationVenueName

- **Field API Name:** `std__PublicationVenueName__c`
- **Data Type:** TEXT
- **Description:** The full official name of the publication venue.

### PublicationVenueType

- **Field API Name:** `std__PublicationVenueType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the publication venue.

### PublisherId

- **Field API Name:** `std__PublisherId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the publication venue as its publisher.

### ResearchFieldName

- **Field API Name:** `std__ResearchFieldName__c`
- **Data Type:** TEXT
- **Description:** The disciplines or domains of the publication venue.

### ShortName

- **Field API Name:** `std__ShortName__c`
- **Data Type:** TEXT
- **Description:** The abbreviated name of the publication venue.

### SourceSystemName

- **Field API Name:** `std__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** Specifies the reference source of the publication venue.

### StartDate

- **Field API Name:** `std__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the publication venue begins publication.

### Status

- **Field API Name:** `std__Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the operational status of the publication venue.

### WebsiteUrl

- **Field API Name:** `std__WebsiteUrl__c`
- **Data Type:** URL
- **Description:** The website URL of the publication venue.
