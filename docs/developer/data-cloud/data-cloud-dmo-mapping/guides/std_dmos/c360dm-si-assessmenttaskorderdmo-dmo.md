---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07b38fe3b21d80d7270eecff671f1dd60ec7016984acd995647c001b7b87b33d
title: Assessment Task Order DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmenttaskorderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmenttaskorderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cef8e3451125e1c1913240d5bb90e626eeddfcc231d1fb39d7cf24c7f4c81aaf
products:
  - Data 360
---
# Assessment Task Order DMO

## Object Properties

**Object API Name:** `ssot__AssessmentTaskOrder__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssessmentTaskId](#assessmenttaskid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [RetailStoreId](#retailstoreid)
- [SalesOrderId](#salesorderid)

### AssessmentTaskId

- **Field API Name:** `ssot__AssessmentTaskId__c`
- **Data Type:** TEXT
- **Description:** The Assessment Task associated with this record.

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
- **Description:** Required. A unique, system-generated identifier for this AssessmentTaskOrder record. Maximum size is 15 characters.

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
- **Description:** The assessment task for the order creation task.

### RetailStoreId

- **Field API Name:** `ssot__RetailStoreId__c`
- **Data Type:** TEXT
- **Description:** The store for which this record is associated with.

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Represent the Order Id which is placed during the visit against an assessment.
