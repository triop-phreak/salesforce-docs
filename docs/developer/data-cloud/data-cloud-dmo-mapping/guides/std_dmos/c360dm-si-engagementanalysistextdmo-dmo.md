---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e24cc54c8956df6a4df3c42d5eaa73ba908443578adf4c03ea0dded7278af4a
title: Engagement Analysis Text DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementanalysistextdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 229b984a98ad56d1cc9e3a6a742a5e6faa0dd8ebc341fb562f7d28d65ee2d1d4
products:
  - Data 360
---
# Engagement Analysis Text DMO

## Object Properties

**Object API Name:** `ssot__EngagementAnalysisText__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EngagementAnalysisTextSessionId** has a FOREIGNKEY relationship with the [Engagement Analysis Text Session DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextsessiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelSourceName](#channelsourcename)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementAnalysisPayloadText](#engagementanalysispayloadtext)
- [EngagementAnalysisTextEndDateTime](#engagementanalysistextenddatetime)
- [EngagementAnalysisTextSessionId](#engagementanalysistextsessionid)
- [EngagementAnalysisTextStartDateTime](#engagementanalysistextstartdatetime)
- [EngagementChannelSourceType](#engagementchannelsourcetype)
- [Id](#id)
- [InsightsExtractionStatus](#insightsextractionstatus)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementAnalysisTextSessionId](#kq_engagementanalysistextsessionid)
- [KQ_Id](#kq_id)
- [ShouldSkipInsightProcessing](#shouldskipinsightprocessing)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelSourceName

- **Field API Name:** `ChannelSourceName__c`
- **Data Type:** TEXT
- **Description:** Identifies the source name for the channel for which insights are generated.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementAnalysisPayloadText

- **Field API Name:** `ssot__EngagementAnalysisPayloadText__c`
- **Data Type:** TEXT
- **Description:** The LLM-generated call summary that corresponds to the parent topic. Maximum size is 255 characters.

### EngagementAnalysisTextEndDateTime

- **Field API Name:** `ssot__EngagementAnalysisTextEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the engagement analysis text end date time.

### EngagementAnalysisTextSessionId

- **Field API Name:** `ssot__EngagementAnalysisTextSessionId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. EngagementAnalysisTexts is the relationship name and Engagement Analysis Text Session is the referenced object. Maximum size is 15 characters.

### EngagementAnalysisTextStartDateTime

- **Field API Name:** `ssot__EngagementAnalysisTextStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the engagement analysis text start date time.

### EngagementChannelSourceType

- **Field API Name:** `ssot__EngagementChannelSourceType__c`
- **Data Type:** TEXT
- **Description:** The type of engagement analysis text. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EngagementAnalysisText record. Maximum size is 15 characters.

### InsightsExtractionStatus

- **Field API Name:** `ssot__InsightsExtractionStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the engagement analysis text. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementAnalysisTextSessionId

- **Field API Name:** `KQ_EngagementAnalysisTextSessionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementAnalysisTextSessionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ShouldSkipInsightProcessing

- **Field API Name:** `ShouldSkipInsightProcessing__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether insights should be generated. The default value is null.
