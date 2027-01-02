---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90cb2c0b2890871a96ae431a837a64839eb4cc9a30ccdc3da2058f8a3c8e7112
title: Cc Dim Geography DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccdimgeographydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimgeographydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cb717214481f81f6276dbc0b3e16bc972cdf252bbba5b6b524cee0adaf6b6ce
products:
  - Data 360
---
# Cc Dim Geography DMO

This DMO provides geographical information, particularly for regions and countries. Each region rolls up to a country.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcDimGeography_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CountryCode](#countrycode)
- [CountryId](#countryid)
- [CountryName](#countryname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [Iso3166AlphaCode](#iso3166alphacode)
- [KQ_Id](#kq_id)
- [RegionCode](#regioncode)
- [RegionId](#regionid)
- [RegionName](#regionname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CountryCode

- **Field API Name:** `CountryCode__c`
- **Data Type:** TEXT
- **Description:** Abbreviated code for the country.

### CountryId

- **Field API Name:** `CountryId__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a country.

### CountryName

- **Field API Name:** `CountryName__c`
- **Data Type:** TEXT
- **Description:** Full name of the country.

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
- **Description:** Unique identifier for a state or region.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Iso3166AlphaCode

- **Field API Name:** `Iso3166AlphaCode__c`
- **Data Type:** TEXT
- **Description:** ISO 3166 alpha code for the country.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RegionCode

- **Field API Name:** `RegionCode__c`
- **Data Type:** TEXT
- **Description:** Abbreviated code for the state or region.

### RegionId

- **Field API Name:** `RegionId__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for a state or region.

### RegionName

- **Field API Name:** `RegionName__c`
- **Data Type:** TEXT
- **Description:** Full name of the state or region.
