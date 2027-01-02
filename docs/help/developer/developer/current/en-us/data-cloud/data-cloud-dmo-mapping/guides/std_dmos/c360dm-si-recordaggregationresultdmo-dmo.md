---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb1aa97d973d2cd54df8e97bf345fcf844a85c3f748154088cbd6de4e07c8cee
title: Record Aggregation Result DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-recordaggregationresultdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recordaggregationresultdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf5d12cecfc99669f2ea9e62451bedcc248419502a30f9035e5092e9539120db
products:
  - Data 360
---
# Record Aggregation Result DMO

## Object Properties

**Object API Name:** `ssot__RecordAggregationResult__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AggregateFromRecordId](#aggregatefromrecordid)
- [AggregateToRecordId](#aggregatetorecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [RecordAggregationDefinitionName](#recordaggregationdefinitionname)

### AggregateFromRecordId

- **Field API Name:** `ssot__AggregateFromRecordId__c`
- **Data Type:** TEXT
- **Description:** The record from which data is aggregated.

### AggregateToRecordId

- **Field API Name:** `ssot__AggregateToRecordId__c`
- **Data Type:** TEXT
- **Description:** The record to which data is aggregated.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** Required. A unique, system-generated identifier for this RecordAggregationResult record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record aggregation result.

### RecordAggregationDefinitionName

- **Field API Name:** `ssot__RecordAggregationDefinitionName__c`
- **Data Type:** TEXT
- **Description:** The record aggregation definition for the data aggregation from the aggregate-from record to the aggregate-to record.
