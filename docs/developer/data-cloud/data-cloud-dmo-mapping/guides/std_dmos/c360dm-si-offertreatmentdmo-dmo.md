---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4555fa8291e00f31b529b0b5a144fda2b7be38c9b76fae6c384fd78b52c08c94
title: Offer Treatment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-offertreatmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offertreatmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6a0b2c7b04fd37652d7070bfd8b8ad846609df0d6174e5b0e2f00978d4ae26c
products:
  - Data 360
---
# Offer Treatment DMO

## Object Properties

**Object API Name:** `ssot__OfferTreatment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.
- **EngagementChannelType** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.


## Fields

- [CallToActionText](#calltoactiontext)
- [CallToActionUrl](#calltoactionurl)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementChannelType](#engagementchanneltype)
- [ExternalCmsFldrUrl](#externalcmsfldrurl)
- [Id](#id)
- [ImageUrl](#imageurl)
- [IntentType](#intenttype)
- [InternalCmsFldrUrl](#internalcmsfldrurl)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementChannelType](#kq_engagementchanneltype)
- [KQ_Id](#kq_id)
- [KQ_OfferId](#kq_offerid)
- [Language](#language)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OfferBodyText](#offerbodytext)
- [OfferHeadingText](#offerheadingtext)
- [OfferId](#offerid)
- [OfferTreatmentCode](#offertreatmentcode)
- [OutputFormatType](#outputformattype)
- [OutputText](#outputtext)
- [Status](#status)
- [SystemModstamp](#systemmodstamp)
- [ToneType](#tonetype)

### CallToActionText

- **Field API Name:** `ssot__CallToActionText__c`
- **Data Type:** TEXT
- **Description:** The link text of the redirect URL.

### CallToActionUrl

- **Field API Name:** `ssot__CallToActionUrl__c`
- **Data Type:** TEXT
- **Description:** The link of the redirect URL.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** The source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelType

- **Field API Name:** `ssot__EngagementChannelType__c`
- **Data Type:** TEXT
- **Description:** The ID of the communication channel type associated with the offer.

### ExternalCmsFldrUrl

- **Field API Name:** `ssot__ExternalCmsFldrUrl__c`
- **Data Type:** TEXT
- **Description:** The URL of the external content management system folder where the assets of the offer are located.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OfferTreatment record. Maximum size is 15 characters.

### ImageUrl

- **Field API Name:** `ssot__ImageUrl__c`
- **Data Type:** TEXT
- **Description:** The URL of the offer's image.

### IntentType

- **Field API Name:** `IntentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the intent type.

### InternalCmsFldrUrl

- **Field API Name:** `ssot__InternalCmsFldrUrl__c`
- **Data Type:** TEXT
- **Description:** The URL of the content management system folder where the assets of the offer are located.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementChannelType

- **Field API Name:** `KQ_EngagementChannelType__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelType

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OfferId

- **Field API Name:** `KQ_OfferId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OfferId

### Language

- **Field API Name:** `ssot__Language__c`
- **Data Type:** TEXT
- **Description:** The language of the treatment.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the offer treatment.

### OfferBodyText

- **Field API Name:** `ssot__OfferBodyText__c`
- **Data Type:** TEXT
- **Description:** The body of the offer.

### OfferHeadingText

- **Field API Name:** `ssot__OfferHeadingText__c`
- **Data Type:** TEXT
- **Description:** The heading of the offer.

### OfferId

- **Field API Name:** `ssot__OfferId__c`
- **Data Type:** TEXT
- **Description:** The ID of the offer associated with communication channel type.

### OfferTreatmentCode

- **Field API Name:** `OfferTreatmentCode__c`
- **Data Type:** TEXT
- **Description:** The treatment code of the offer treatment.

### OutputFormatType

- **Field API Name:** `ssot__OutputFormatType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the output format type.

### OutputText

- **Field API Name:** `ssot__OutputText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the output text.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified by a user or by an automated process.

### ToneType

- **Field API Name:** `ToneType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tone type.
