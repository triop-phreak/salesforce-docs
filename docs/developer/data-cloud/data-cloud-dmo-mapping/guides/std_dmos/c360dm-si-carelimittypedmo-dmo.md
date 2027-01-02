---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 930a82f2e9467bd101d57b81e1872cecb9b7152f89cd1322339eb38ac4f35f5e
title: Care Limit Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carelimittypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carelimittypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4f09e00dbbc0a440d27ff9497645b104c3c18114878ca3c995addc29e94df67
products:
  - Data 360
---
# Care Limit Type DMO

## Object Properties

**Object API Name:** `ssot__CareLimitType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LanguageId** has a FOREIGNKEY relationship with the [Person Language DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personlanguagedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LanguageId](#kq_languageid)
- [LanguageId](#languageid)
- [LimitTypeCode](#limittypecode)
- [MetricType](#metrictype)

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
- **Description:** Required. A unique, system-generated identifier for this CareLimitType record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LanguageId

- **Field API Name:** `KQ_LanguageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LanguageId

### LanguageId

- **Field API Name:** `ssot__LanguageId__c`
- **Data Type:** TEXT
- **Description:** Languages a person can comprehend and level of comprehension.

### LimitTypeCode

- **Field API Name:** `ssot__LimitTypeCode__c`
- **Data Type:** TEXT
- **Description:** Source of limit on benefit provision, such as a co-insurance requirement.

### MetricType

- **Field API Name:** `ssot__MetricType__c`
- **Data Type:** TEXT
- **Description:** Quantity used for calculating the benefit limit, such as number of visits, amount spent, or percentage of allowed expenditure.
