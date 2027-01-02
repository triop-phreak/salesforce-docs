---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ca8a5c5ccc646bf683ed56c7f2a297972249609ef6cbe8416069873cf591af9
title: Currency Static Conversion Rate DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-currencystaticconversionratedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-currencystaticconversionratedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42545a923f349800894a6c209460fb482c5dc3662901f589aa51911713211302
products:
  - Data 360
---
# Currency Static Conversion Rate DMO

## Object Properties

**Object API Name:** `ssot__CurrencyStaticConversionRate__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FromISOCurrencyCode](#fromisocurrencycode)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [RateDenominatorNumber](#ratedenominatornumber)
- [RateNumeratorNumber](#ratenumeratornumber)
- [ToISOCurrencyCode](#toisocurrencycode)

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

### FromISOCurrencyCode

- **Field API Name:** `ssot__FromISOCurrencyCode__c`
- **Data Type:** TEXT
- **Description:** A system of money in general use in a particular country.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CurrencyStaticConversionRate record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RateDenominatorNumber

- **Field API Name:** `ssot__RateDenominatorNumber__c`
- **Data Type:** DOUBLE
- **Description:** When divided into the Rate Numerator, it provides the conversion rate of the From Currency to the To Currency.

### RateNumeratorNumber

- **Field API Name:** `ssot__RateNumeratorNumber__c`
- **Data Type:** DOUBLE
- **Description:** When divided by the Rate Denominator, it provides the conversion rate of the From Currency to the To Currency.

### ToISOCurrencyCode

- **Field API Name:** `ssot__ToISOCurrencyCode__c`
- **Data Type:** TEXT
- **Description:** A system of money in general use in a particular country.
