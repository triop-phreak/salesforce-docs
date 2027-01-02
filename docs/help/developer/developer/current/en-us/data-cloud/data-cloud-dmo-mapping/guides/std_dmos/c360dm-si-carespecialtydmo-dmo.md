---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69c2ebd670424de19f4638ba5d444d04ed4ee6c9d4c4320e0dc8585ece9a1b2c
title: Care Specialty DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carespecialtydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carespecialtydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bc19739c686899873bdc1b7c53744d6edb67004cfe477d2c18d3fccccea968e
products:
  - Data 360
---
# Care Specialty DMO

## Object Properties

**Object API Name:** `ssot__CareSpecialty__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [CareSpecialtyType](#carespecialtytype)
- [CareSpecialtyUsageType](#carespecialtyusagetype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [Name](#name)
- [SpecialtyCode](#specialtycode)

### CareSpecialtyType

- **Field API Name:** `ssot__CareSpecialtyType__c`
- **Data Type:** TEXT
- **Description:** Type of care specialty. For example, Food and Nutrition, Housing and Maintenance, Goods, Transit, Health, Money, Care, Education, Employment, Legal.

### CareSpecialtyUsageType

- **Field API Name:** `ssot__CareSpecialtyUsageType__c`
- **Data Type:** TEXT
- **Description:** Whether this speciality is related to the practitioner, the organization, or both.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the specialty.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which this specialty is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date after which this specialty is no longer effective.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareSpecialty record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the record is active.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the specialty.

### SpecialtyCode

- **Field API Name:** `ssot__SpecialtyCode__c`
- **Data Type:** TEXT
- **Description:** The code for the specialty.
