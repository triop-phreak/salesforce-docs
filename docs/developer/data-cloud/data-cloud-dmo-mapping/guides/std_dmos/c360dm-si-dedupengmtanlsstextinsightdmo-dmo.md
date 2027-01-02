---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11d46eb0ac8cfda81336080ef3fa2be00040ff28350e0202c0977a6e8f543adc
title: Dedup Engagement Analysis Text Insight DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-dedupengmtanlsstextinsightdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-dedupengmtanlsstextinsightdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93eda7d50d0e4baac18574fb5b2901c7d78c2e660c31a3c7ddfe10abb01a8edf
products:
  - Data 360
---
# Dedup Engagement Analysis Text Insight DMO

## Object Properties

**Object API Name:** `ssot__DedupEngmtAnlssTextInsight__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LatestEngmtAnlyssGroupingExecutionId** has a FOREIGNKEY relationship with the [Engagement Analysis Grouping Execution DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysisgroupingexecutiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeletedAt](#deletedat)
- [Id](#id)
- [InsightType](#insighttype)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LatestEngmtAnlyssGroupingExecutionId](#kq_latestengmtanlyssgroupingexecutionid)
- [LastModifiedDate](#lastmodifieddate)
- [LatestEngmtAnlyssGroupingExecutionId](#latestengmtanlyssgroupingexecutionid)
- [RepresentativeInsightText](#representativeinsighttext)
- [Status](#status)
- [SummaryText](#summarytext)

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

### DeletedAt

- **Field API Name:** `ssot__DeletedAt__c`
- **Data Type:** DATETIME
- **Description:** Stores the date when the record was deleted (Soft Delete).

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this DedupEngmtAnlssTextInsight record. Maximum size is 15 characters.

### InsightType

- **Field API Name:** `ssot__InsightType__c`
- **Data Type:** TEXT
- **Description:** Store the insight type. This helps in future proofing the DMO: that's  if in future, we plan to perform deduplication on insights other thanTopics, then the same DMO can be used. Type of insight being deduplicated (, Topic, KeyPhrases).

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LatestEngmtAnlyssGroupingExecutionId

- **Field API Name:** `KQ_LatestEngmtAnlyssGroupingExecutionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LatestEngmtAnlyssGroupingExecutionId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### LatestEngmtAnlyssGroupingExecutionId

- **Field API Name:** `ssot__LatestEngmtAnlyssGroupingExecutionId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. DedupEngmtAnlssTextInsights is the relationship name and Engagement Analysis Grouping Execution is the referenced object. Maximum size is 15 characters.

### RepresentativeInsightText

- **Field API Name:** `ssot__RepresentativeInsightText__c`
- **Data Type:** TEXT
- **Description:** Required. The title of the topic that describes the text insight. Maximum size is 50 characters.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the text insight. Maximum size is 15 characters.

### SummaryText

- **Field API Name:** `ssot__SummaryText__c`
- **Data Type:** TEXT
- **Description:** Required. A detailed explanation of the topic. Maximum size is 255 characters.
