---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3cd8bde9c78998e54ee7471654d967e2ad7e1e840641e496d07429169555113
title: Video Call DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-videocalldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-videocalldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29e0eb0a140958d37bb48d0862d0fbb4be35e47fa1ec1b404fe3cfb22c361de5
products:
  - Data 360
---
# Video Call DMO

## Object Properties

**Object API Name:** `ssot__VideoCall__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedToId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **RelatedToId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DurationInSecondsQuantity](#durationinsecondsquantity)
- [EndDateTime](#enddatetime)
- [ExternalRecordId](#externalrecordid)
- [Id](#id)
- [IntelligenceScoreNumber](#intelligencescorenumber)
- [InternalOrganizationId](#internalorganizationid)
- [IsCallCoachingIncluded](#iscallcoachingincluded)
- [IsDiarizationOptIn](#isdiarizationoptin)
- [IsRecorded](#isrecorded)
- [KQ_Id](#kq_id)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_RelatedToId](#kq_relatedtoid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OwnerId](#ownerid)
- [RelatedToId](#relatedtoid)
- [RelatedToObject](#relatedtoobject)
- [StartDateTime](#startdatetime)
- [SystemModstamp](#systemmodstamp)
- [TranscribedLanguage](#transcribedlanguage)
- [VendorMeetingId](#vendormeetingid)
- [VendorMeetingKey](#vendormeetingkey)
- [VendorName](#vendorname)
- [VideoCallType](#videocalltype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### DurationInSecondsQuantity

- **Field API Name:** `ssot__DurationInSecondsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the end date time.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IntelligenceScoreNumber

- **Field API Name:** `ssot__IntelligenceScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the intelligence score number. Do not include currency symbols or commas.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsCallCoachingIncluded

- **Field API Name:** `ssot__IsCallCoachingIncluded__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is call coaching included (true) or not (false).

### IsDiarizationOptIn

- **Field API Name:** `ssot__IsDiarizationOptIn__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is diarization opt in (true) or not (false).

### IsRecorded

- **Field API Name:** `ssot__IsRecorded__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is recorded (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_RelatedToId

- **Field API Name:** `KQ_RelatedToId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedToId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### RelatedToId

- **Field API Name:** `ssot__RelatedToId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedToObject

- **Field API Name:** `ssot__RelatedToObject__c`
- **Data Type:** TEXT
- **Description:** Reference to a related object associated with this record.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the start date time.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last system modification.

### TranscribedLanguage

- **Field API Name:** `ssot__TranscribedLanguage__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the transcribed language.

### VendorMeetingId

- **Field API Name:** `ssot__VendorMeetingId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### VendorMeetingKey

- **Field API Name:** `ssot__VendorMeetingKey__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the vendor meeting key.

### VendorName

- **Field API Name:** `ssot__VendorName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the vendor name.

### VideoCallType

- **Field API Name:** `ssot__VideoCallType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the video call type.
