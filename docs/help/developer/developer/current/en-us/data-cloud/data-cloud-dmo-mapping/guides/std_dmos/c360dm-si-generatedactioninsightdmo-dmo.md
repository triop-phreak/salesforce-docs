---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee5aa18e60553669d8ab8ec9927ade83f049a321d4d1c690c6986d4f57b32896
title: Generated Action Insight DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-generatedactioninsightdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-generatedactioninsightdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7953fc112b369cc0e74b60e6157f7803d51a57bf99961e838fb31e27ea7b55d
products:
  - Data 360
---
# Generated Action Insight DMO

An Agent's recommendation of an action to take, related to a Deduplicated Insight, which was derived from analysis of text originating with user and customer engagements.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GeneratedActionInsight_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DedupEngmtAnlssTextInsightId** has a FOREIGNKEY relationship with the [Dedup Engagement Analysis Text Insight DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-dedupengmtanlsstextinsightdmo-dmo.md) `Id` field.


## Fields

- [ActionDescription](#actiondescription)
- [AggregatedServiceInteractionSummaryText](#aggregatedserviceinteractionsummarytext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DedupEngmtAnlssTextInsightId](#dedupengmtanlsstextinsightid)
- [GeneratedAction](#generatedaction)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DedupEngmtAnlssTextInsightId](#kq_dedupengmtanlsstextinsightid)
- [KQ_Id](#kq_id)
- [Name](#name)

### ActionDescription

- **Field API Name:** `ActionDescription__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the action description.

### AggregatedServiceInteractionSummaryText

- **Field API Name:** `AggregatedServiceInteractionSummaryText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the aggregated service interaction summary text.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DedupEngmtAnlssTextInsightId

- **Field API Name:** `DedupEngmtAnlssTextInsightId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GeneratedAction

- **Field API Name:** `GeneratedAction__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the generated action.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DedupEngmtAnlssTextInsightId

- **Field API Name:** `KQ_DedupEngmtAnlssTextInsightId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DedupEngmtAnlssTextInsightId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.
