---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 505be85273d9ea108e4721cffb93b27fe880d9e9b79c22069dbf2b92cf8eceec
title: Dedup Engagement Anlss Txt Insight Assoc DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-dedupengmtanlsstextinsightassocdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-dedupengmtanlsstextinsightassocdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 745539a9c5edad7a1f23030561c618643cb0bd92c19fcdf48f6c99eb8b3d2d80
products:
  - Data 360
---
# Dedup Engagement Anlss Txt Insight Assoc DMO

## Object Properties

**Object API Name:** `ssot__DedupEngmtAnlssTextInsightAssoc__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EngagementAnalysisTextInsightId** has a FOREIGNKEY relationship with the [Engagement Analysis Text Insight DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextinsightdmo-dmo.md) `Id` field.
- **DedupEngmtAnlssTxtInsightId** has a FOREIGNKEY relationship with the [Dedup Engagement Analysis Text Insight DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-dedupengmtanlsstextinsightdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DedupEngmtAnlssTxtInsightId](#dedupengmtanlsstxtinsightid)
- [DeletedAt](#deletedat)
- [DistanceFromCenterNumber](#distancefromcenternumber)
- [EngagementAnalysisTextInsightId](#engagementanalysistextinsightid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DedupEngmtAnlssTxtInsightId](#kq_dedupengmtanlsstxtinsightid)
- [KQ_EngagementAnalysisTextInsightId](#kq_engagementanalysistextinsightid)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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

### DedupEngmtAnlssTxtInsightId

- **Field API Name:** `ssot__DedupEngmtAnlssTxtInsightId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeletedAt

- **Field API Name:** `ssot__DeletedAt__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the deleted at.

### DistanceFromCenterNumber

- **Field API Name:** `ssot__DistanceFromCenterNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the distance from center number. Do not include currency symbols or commas.

### EngagementAnalysisTextInsightId

- **Field API Name:** `ssot__EngagementAnalysisTextInsightId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DedupEngmtAnlssTxtInsightId

- **Field API Name:** `KQ_DedupEngmtAnlssTxtInsightId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DedupEngmtAnlssTxtInsightId

### KQ_EngagementAnalysisTextInsightId

- **Field API Name:** `KQ_EngagementAnalysisTextInsightId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementAnalysisTextInsightId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.
