---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37a04a1c50bb01a49f7514b4924a007899db4b5c2ce1122ddc838aeb43f50176
title: Locale DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-localedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-localedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0011fd3a0b6dd6c48e33121749dd3c83f375c1d2109c8eb2f31e006482cbb152
products:
  - Data 360
---
# Locale DMO

## Object Properties

**Object API Name:** `ssot__Locale__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GeographicRegion](#geographicregion)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Language](#language)
- [LocaleCode](#localecode)
- [LocaleName](#localename)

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

### GeographicRegion

- **Field API Name:** `ssot__GeographicRegion__c`
- **Data Type:** TEXT
- **Description:** An area (country, country region) that has language-specific names.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Locale record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Language

- **Field API Name:** `ssot__Language__c`
- **Data Type:** TEXT
- **Description:** Required. The language of the locale. Maximum size is 36 characters.

### LocaleCode

- **Field API Name:** `ssot__LocaleCode__c`
- **Data Type:** TEXT
- **Description:** A code used to identify a Locale.

### LocaleName

- **Field API Name:** `ssot__LocaleName__c`
- **Data Type:** TEXT
- **Description:** Name of the Locale. A combination of country code and language code. For example, US-ENG.
