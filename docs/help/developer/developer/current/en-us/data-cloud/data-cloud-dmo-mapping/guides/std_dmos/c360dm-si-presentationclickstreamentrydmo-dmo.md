---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 612be47282d596a4a21e4e74c2adc8dd07f455349a71c2f0d3666d837548ae18
title: Presentation Click Stream Entry DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-presentationclickstreamentrydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationclickstreamentrydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 32976b0cad3ad0820e71864f440a16e362757db7a8e675451b91f4c3c0e85991
products:
  - Data 360
---
# Presentation Click Stream Entry DMO

## Object Properties

**Object API Name:** `ssot__PresentationClickStreamEntry__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **VisitId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **ProviderVisitPrdDetailingId** has a FOREIGNKEY relationship with the [Provider Visit Product Detailing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitproductdetailingdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ProviderVisitId** has a FOREIGNKEY relationship with the [Provider Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitdmo-dmo.md) `Id` field.
- **ProviderVisitDtlProductMsgId** has a FOREIGNKEY relationship with the [Provider Visit Detailing Product Message DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-providervisitdtlproductmessagedmo-dmo.md) `Id` field.
- **ProductReferenceRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductReferenceRecordId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.
- **ProductGuidanceId** has a FOREIGNKEY relationship with the [Product Guidance DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productguidancedmo-dmo.md) `Id` field.
- **PresentationPage** has a FOREIGNKEY relationship with the [Presentation Page DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-presentationpagedmo-dmo.md) `Id` field.
- **PresentationPageContentVerId** has a FOREIGNKEY relationship with the [Content Document Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentdocumentversiondmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AccountLoginName](#accountloginname)
- [ActualUsageDurationNumber](#actualusagedurationnumber)
- [AttendeeBrowserName](#attendeebrowsername)
- [AttendeeDeviceOSName](#attendeedeviceosname)
- [AttendeeDeviceTypeText](#attendeedevicetypetext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentEventDescription](#contenteventdescription)
- [ContentEventIdentifier](#contenteventidentifier)
- [ContentEventType](#contenteventtype)
- [ContentName](#contentname)
- [ContentPageIdentifier](#contentpageidentifier)
- [ContentReactionNumber](#contentreactionnumber)
- [ContentUrl](#contenturl)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_PresentationPage](#kq_presentationpage)
- [KQ_PresentationPageContentVerId](#kq_presentationpagecontentverid)
- [KQ_ProductGuidanceId](#kq_productguidanceid)
- [KQ_ProductReferenceRecordId](#kq_productreferencerecordid)
- [KQ_ProviderVisitDtlProductMsgId](#kq_providervisitdtlproductmsgid)
- [KQ_ProviderVisitId](#kq_providervisitid)
- [KQ_ProviderVisitPrdDetailingId](#kq_providervisitprddetailingid)
- [KQ_VisitId](#kq_visitid)
- [MetricEntryType](#metricentrytype)
- [MetricType](#metrictype)
- [Name](#name)
- [PresentationFileName](#presentationfilename)
- [PresentationId](#presentationid)
- [PresentationName](#presentationname)
- [PresentationPage](#presentationpage)
- [PresentationPageContentVerId](#presentationpagecontentverid)
- [PresentationVersionText](#presentationversiontext)
- [ProductGuidanceId](#productguidanceid)
- [ProductRecordObject](#productrecordobject)
- [ProductReferenceRecordId](#productreferencerecordid)
- [ProviderVisitDtlProductMsgId](#providervisitdtlproductmsgid)
- [ProviderVisitId](#providervisitid)
- [ProviderVisitPrdDetailingId](#providervisitprddetailingid)
- [ProviderVisitType](#providervisittype)
- [UsageEndDateTime](#usageenddatetime)
- [UsageStartDateTime](#usagestartdatetime)
- [VisitId](#visitid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** A reference to the Account object, identifying the account on which the call was made. This field links the call data to a specific account for tracking purposes.

### AccountLoginName

- **Field API Name:** `ssot__AccountLoginName__c`
- **Data Type:** TEXT
- **Description:** The name of the guest attendee used to log in remotely, if applicable. This is typically used to track guest users accessing the remote session.

### ActualUsageDurationNumber

- **Field API Name:** `ssot__ActualUsageDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** Records the total time, in seconds, that the user (during a face-to-face interaction) or the attendee (in a remote session) spent on a slide.

### AttendeeBrowserName

- **Field API Name:** `ssot__AttendeeBrowserName__c`
- **Data Type:** TEXT
- **Description:** Identifies the web browser used by the attendee during a remote session.

### AttendeeDeviceOSName

- **Field API Name:** `ssot__AttendeeDeviceOSName__c`
- **Data Type:** TEXT
- **Description:** The operating system used by the attendee's device during a remote session.

### AttendeeDeviceTypeText

- **Field API Name:** `ssot__AttendeeDeviceTypeText__c`
- **Data Type:** TEXT
- **Description:** Indicates the type of device (, smartphone, tablet, computer) used by the attendee during a remote session.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentEventDescription

- **Field API Name:** `ContentEventDescription__c`
- **Data Type:** TEXT
- **Description:** A detailed description of the event that occurred within the content. Applicable only for presentation clickstream entries with a Metric Entry Type of In-Content.

### ContentEventIdentifier

- **Field API Name:** `ContentEventIdentifier__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for the specific event that occurred within the content. Applicable only for presentation clickstream entries with a Metric Entry Type of In-Content.

### ContentEventType

- **Field API Name:** `ContentEventType__c`
- **Data Type:** TEXT
- **Description:** The type of event that occurred within the content. Applicable only for presentation clickstream entries with a Metric Entry Type of In-Content.

### ContentName

- **Field API Name:** `ssot__ContentName__c`
- **Data Type:** TEXT
- **Description:** The name of the public content.

### ContentPageIdentifier

- **Field API Name:** `ssot__ContentPageIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifies the specific slide within a Presentation Page container (sequence).

### ContentReactionNumber

- **Field API Name:** `ssot__ContentReactionNumber__c`
- **Data Type:** DOUBLE
- **Description:** Captures the reaction to the presentation page—positive (1), negative (-1), or neutral (0).

### ContentUrl

- **Field API Name:** `ssot__ContentUrl__c`
- **Data Type:** TEXT
- **Description:** The public content URL opened during the presentation.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** Name of the original source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PresentationClickStreamEntry record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PresentationPage

- **Field API Name:** `KQ_PresentationPage__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PresentationPage

### KQ_PresentationPageContentVerId

- **Field API Name:** `KQ_PresentationPageContentVerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PresentationPageContentVerId

### KQ_ProductGuidanceId

- **Field API Name:** `KQ_ProductGuidanceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductGuidanceId

### KQ_ProductReferenceRecordId

- **Field API Name:** `KQ_ProductReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductReferenceRecordId

### KQ_ProviderVisitDtlProductMsgId

- **Field API Name:** `KQ_ProviderVisitDtlProductMsgId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderVisitDtlProductMsgId

### KQ_ProviderVisitId

- **Field API Name:** `KQ_ProviderVisitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderVisitId

### KQ_ProviderVisitPrdDetailingId

- **Field API Name:** `KQ_ProviderVisitPrdDetailingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderVisitPrdDetailingId

### KQ_VisitId

- **Field API Name:** `KQ_VisitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VisitId

### MetricEntryType

- **Field API Name:** `MetricEntryType__c`
- **Data Type:** TEXT
- **Description:** The type of metric captured by this presentation clickstream entry record.

### MetricType

- **Field API Name:** `ssot__MetricType__c`
- **Data Type:** TEXT
- **Description:** The type of metric being collected from the clickstream, such as Tracking or Content Rating.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the presentation click streame entity record.

### PresentationFileName

- **Field API Name:** `ssot__PresentationFileName__c`
- **Data Type:** TEXT
- **Description:** The name of the presentation page on which click stream data is captured.

### PresentationId

- **Field API Name:** `ssot__PresentationId__c`
- **Data Type:** TEXT
- **Description:** A reference to the Presentation object, linking the record to the presentation on which clickstream data was captured.

### PresentationName

- **Field API Name:** `ssot__PresentationName__c`
- **Data Type:** TEXT
- **Description:** The name of the presentation from which the clickstream data was captured.

### PresentationPage

- **Field API Name:** `ssot__PresentationPage__c`
- **Data Type:** TEXT
- **Description:** A reference to the Presentation page object, identifying the specific page where the clickstream data was recorded.

### PresentationPageContentVerId

- **Field API Name:** `ssot__PresentationPageContentVerId__c`
- **Data Type:** TEXT
- **Description:** The presentation page version linked to the clickstream metrics record.

### PresentationVersionText

- **Field API Name:** `ssot__PresentationVersionText__c`
- **Data Type:** TEXT
- **Description:** The version of the presentation that was displayed during the session.

### ProductGuidanceId

- **Field API Name:** `ssot__ProductGuidanceId__c`
- **Data Type:** TEXT
- **Description:** A reference to the Product Guidance object, linking a specific product message to a presentation page presented and the clickstream metric record.

### ProductRecordObject

- **Field API Name:** `ssot__ProductRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the product reference record.

### ProductReferenceRecordId

- **Field API Name:** `ssot__ProductReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** A reference to both the Product2 and LSMarketableProduct objects, associating a product with the presentation page presented and the clickstream metric record.

### ProviderVisitDtlProductMsgId

- **Field API Name:** `ssot__ProviderVisitDtlProductMsgId__c`
- **Data Type:** TEXT
- **Description:** The product message which was discussed during presentation.

### ProviderVisitId

- **Field API Name:** `ssot__ProviderVisitId__c`
- **Data Type:** TEXT
- **Description:** A reference to the Provider Visit object, linking to the overall record of the visit (Call).

### ProviderVisitPrdDetailingId

- **Field API Name:** `ssot__ProviderVisitPrdDetailingId__c`
- **Data Type:** TEXT
- **Description:** A reference to the Provider Visit Product Detailing object, linking to specific product information discussed during the visit.

### ProviderVisitType

- **Field API Name:** `ssot__ProviderVisitType__c`
- **Data Type:** TEXT
- **Description:** The type of remote call, selected from predefined options (Remote Call, Ad-hoc Session, Remote Meeting).

### UsageEndDateTime

- **Field API Name:** `ssot__UsageEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The exact date and time when the user left the slide. For remote sessions, this is captured at the attendee level, not at the user level.

### UsageStartDateTime

- **Field API Name:** `ssot__UsageStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The exact date and time when the user opened the slide. For remote sessions, this is captured at the attendee level, not at the user level.

### VisitId

- **Field API Name:** `ssot__VisitId__c`
- **Data Type:** TEXT
- **Description:** The associated the visit record associated with click stream entry.
