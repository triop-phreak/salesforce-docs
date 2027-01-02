---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0171aa517040851013bab07f25ef7fb4214e261daf0c5b1e89a88002c527346f
title: Cc Fact Realtime Metric DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccfactrealtimemetricdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccfactrealtimemetricdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51facf241397ea9adf2d5d3c7abac8951c647aec252db697ef5b25b99383e481
products:
  - Data 360
---
# Cc Fact Realtime Metric DMO

This DMO contains real-time metric data. Each record represents a metric with its name, value, and timestamp.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcFactRealtimeMetric_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreateDate](#createdate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MetricName](#metricname)
- [MetricValue](#metricvalue)
- [UtcUpdateTimestamp](#utcupdatetimestamp)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreateDate

- **Field API Name:** `CreateDate__c`
- **Data Type:** DATETIME
- **Description:** Timestamp associated with the real time metric.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for real time metrics.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MetricName

- **Field API Name:** `MetricName__c`
- **Data Type:** TEXT
- **Description:** Name given to the real time metric.

### MetricValue

- **Field API Name:** `MetricValue__c`
- **Data Type:** DOUBLE
- **Description:** Value associated with the real time metric.

### UtcUpdateTimestamp

- **Field API Name:** `UtcUpdateTimestamp__c`
- **Data Type:** DATETIME
- **Description:** UTC timestamp of the last update to the real time metric.
