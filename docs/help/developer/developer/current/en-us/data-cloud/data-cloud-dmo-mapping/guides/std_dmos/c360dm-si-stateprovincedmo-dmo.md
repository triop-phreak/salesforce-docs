---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e0e60a44d3366842cd2562d4bcf3bd94cf9fd54809500885c12a5ae65c107f1
title: State Province DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stateprovincedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stateprovincedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3adf0fdde19df50b6adae6c51abb966154783dde6d7a347018643d31f7e625df
products:
  - Data 360
---
# State Province DMO

## Object Properties

**Object API Name:** `ssot__StateProvince__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [CapitalName](#capitalname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FIPSNumber](#fipsnumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [ProvinceStateCode](#provincestatecode)
- [StateProvinceType](#stateprovincetype)

### CapitalName

- **Field API Name:** `ssot__CapitalName__c`
- **Data Type:** TEXT
- **Description:** Name of the captial in the province state. For example, Juneau for Alaska.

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
- **Description:** Description of a State Province.

### FIPSNumber

- **Field API Name:** `ssot__FIPSNumber__c`
- **Data Type:** TEXT
- **Description:** Uniquely identify geographic areas. State-level Federal Information Processing Standard (FIPS) codes have two digits.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this StateProvince record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ProvinceStateCode

- **Field API Name:** `ssot__ProvinceStateCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the province state code.

### StateProvinceType

- **Field API Name:** `ssot__StateProvinceType__c`
- **Data Type:** TEXT
- **Description:** Examples include: State, Federal District, Organized Territory, Unorganized Territory.
