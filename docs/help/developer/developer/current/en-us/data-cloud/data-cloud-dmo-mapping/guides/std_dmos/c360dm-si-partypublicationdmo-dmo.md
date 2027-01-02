---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2e5e6cf3e2f9411238f97ab30c0b156802f9bf2f0b0e0f4474e53746f1e4a78
title: Party Publication DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partypublicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partypublicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a3707afe456038b1ac19f62e3718640d20fc2b8104f59144049a77781dd54bf
products:
  - Data 360
---
# Party Publication DMO

## Object Properties

**Object API Name:** `ssot__PartyPublication__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CitationCount](#citationcount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [ImpactFactorNumber](#impactfactornumber)
- [InternalOrganizationId](#internalorganizationid)
- [JournalName](#journalname)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [ListingPlatformType](#listingplatformtype)
- [PartyAuthorRole](#partyauthorrole)
- [PartyId](#partyid)
- [PublicationCategory](#publicationcategory)
- [PublicationDate](#publicationdate)
- [PublicationIdentifier](#publicationidentifier)
- [Status](#status)
- [SummaryText](#summarytext)
- [TitleText](#titletext)
- [Url](#url)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CitationCount

- **Field API Name:** `ssot__CitationCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of citations for the party publication.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PartyPublication record. Maximum size is 15 characters.

### ImpactFactorNumber

- **Field API Name:** `ssot__ImpactFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** Impact factor of the publication.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JournalName

- **Field API Name:** `ssot__JournalName__c`
- **Data Type:** TEXT
- **Description:** The journal where the publication is available.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### ListingPlatformType

- **Field API Name:** `ssot__ListingPlatformType__c`
- **Data Type:** TEXT
- **Description:** Platform where the publication is listed.

### PartyAuthorRole

- **Field API Name:** `ssot__PartyAuthorRole__c`
- **Data Type:** TEXT
- **Description:** Role of author.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** The party assoicated with the publication.

### PublicationCategory

- **Field API Name:** `ssot__PublicationCategory__c`
- **Data Type:** TEXT
- **Description:** Category of the journal.

### PublicationDate

- **Field API Name:** `ssot__PublicationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which the publication is available.

### PublicationIdentifier

- **Field API Name:** `ssot__PublicationIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier for the publication.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** Status of the publication.

### SummaryText

- **Field API Name:** `ssot__SummaryText__c`
- **Data Type:** TEXT
- **Description:** The abstract of the publication.

### TitleText

- **Field API Name:** `ssot__TitleText__c`
- **Data Type:** TEXT
- **Description:** The title of the publication.

### Url

- **Field API Name:** `ssot__Url__c`
- **Data Type:** TEXT
- **Description:** The URL to the publication.
