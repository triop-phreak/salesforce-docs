---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e30a52f73bcc92856e370b14904aec9930602c267914099d6387b8de911126d6
title: Engagement Analysis Text Insight DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementanalysistextinsightdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextinsightdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe55dc4d04dfd21708c16db1e3d0a56fc86493012d394beac274e8fed40963f0
products:
  - Data 360
---
# Engagement Analysis Text Insight DMO

## Object Properties

**Object API Name:** `ssot__EngagementAnalysisTextInsight__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EngagementAnalysisTextId** has a FOREIGNKEY relationship with the [Engagement Analysis Text DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextdmo-dmo.md) `Id` field.
- **SubjectParticipant** has a FOREIGNKEY relationship with the [Engagement Analysis Text Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextparticipantdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementAnalysisTextId](#engagementanalysistextid)
- [EngagementAnalysisTextServiceType](#engagementanalysistextservicetype)
- [EngagementChannelSourceType](#engagementchannelsourcetype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementAnalysisTextId](#kq_engagementanalysistextid)
- [KQ_Id](#kq_id)
- [KQ_SubjectParticipant](#kq_subjectparticipant)
- [ParsedResponseText](#parsedresponsetext)
- [RawResponseSchemaVersionNumber](#rawresponseschemaversionnumber)
- [RawResponseText](#rawresponsetext)
- [SubjectParticipant](#subjectparticipant)
- [TextAnalysisInsightType](#textanalysisinsighttype)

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

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementAnalysisTextId

- **Field API Name:** `ssot__EngagementAnalysisTextId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. EngagementAnalysisTextInsights is the relationship name and Engagement Analysis Text is the referenced object. Maximum size is 15 characters.

### EngagementAnalysisTextServiceType

- **Field API Name:** `ssot__EngagementAnalysisTextServiceType__c`
- **Data Type:** TEXT
- **Description:** The type of engagement analysis text insight. Maximum size is 15 characters.

### EngagementChannelSourceType

- **Field API Name:** `ssot__EngagementChannelSourceType__c`
- **Data Type:** TEXT
- **Description:** The type of engagement analysis text insight. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementAnalysisTextId

- **Field API Name:** `KQ_EngagementAnalysisTextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementAnalysisTextId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubjectParticipant

- **Field API Name:** `KQ_SubjectParticipant__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectParticipant

### ParsedResponseText

- **Field API Name:** `ssot__ParsedResponseText__c`
- **Data Type:** TEXT
- **Description:** The text content for the parsed response of the engagement analysis text insight. Maximum size is 255 characters.

### RawResponseSchemaVersionNumber

- **Field API Name:** `RawResponseSchemaVersionNumber__c`
- **Data Type:** TEXT
- **Description:** Schema version (ex. v1.0) of the JSON data stored in RawResponseText.  Maximum size is 15 characters.

### RawResponseText

- **Field API Name:** `ssot__RawResponseText__c`
- **Data Type:** TEXT
- **Description:** The text content for the raw response of the engagement analysis text insight. Maximum size is 255 characters.

### SubjectParticipant

- **Field API Name:** `SubjectParticipant__c`
- **Data Type:** TEXT
- **Description:** Optional reference to a participant of the video call that this insight refers to

### TextAnalysisInsightType

- **Field API Name:** `ssot__TextAnalysisInsightType__c`
- **Data Type:** TEXT
- **Description:** The type of engagement analysis text insight. Maximum size is 15 characters.
