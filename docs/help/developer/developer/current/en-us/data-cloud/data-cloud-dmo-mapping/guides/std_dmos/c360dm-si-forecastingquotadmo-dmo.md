---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42cbe2c8515569ad4eaae23a739662f21655b14ddd499e8de4edde3cf23c70bf
title: Forecasting Quota DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-forecastingquotadmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-forecastingquotadmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 199f15d428f9ca0ad224fff47268af1faa81b8d5116684b12b9e0b6c140b4d3e
products:
  - Data 360
---
# Forecasting Quota DMO

## Object Properties

**Object API Name:** `ssot__ForecastingQuota__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BusinessPeriodId](#businessperiodid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrencyIsoCode](#currencyisocode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ForecastingGroupItemId](#forecastinggroupitemid)
- [ForecastingTypeId](#forecastingtypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAmount](#isamount)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ProductFamily](#productfamily)
- [QuotaAmount](#quotaamount)
- [QuotaAmt](#quotaamt)
- [QuotaOwner](#quotaowner)
- [QuotaQuantity](#quotaquantity)
- [SalesTerritoryId](#salesterritoryid)
- [StartDate](#startdate)

### BusinessPeriodId

- **Field API Name:** `ssot__BusinessPeriodId__c`
- **Data Type:** TEXT
- **Description:** Read only. Period ID for the quota. This is a One to One (1:1) relationship field. ForecastingQuotas is the relationship name and Business Period is the referenced object. Maximum size is 15 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrencyIsoCode

- **Field API Name:** `ssot__CurrencyIsoCode__c`
- **Data Type:** TEXT
- **Description:** The currency code of the quota. If omitted, the default is the importing user’s personal currency.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ForecastingGroupItemId

- **Field API Name:** `ssot__ForecastingGroupItemId__c`
- **Data Type:** TEXT
- **Description:** If a forecast group is assigned to the forecast type, the ID of the group value that the quota belongs to. This field is a relationship field. Available in API version 60.0 and later.

### ForecastingTypeId

- **Field API Name:** `ssot__ForecastingTypeId__c`
- **Data Type:** TEXT
- **Description:** The ID of the related ForecastingType.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAmount

- **Field API Name:** `ssot__IsAmount__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is amount (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of Forecasting Quota.

### ProductFamily

- **Field API Name:** `ssot__ProductFamily__c`
- **Data Type:** TEXT
- **Description:** The product family for the quota. This field is available in API version 29.0 and later.

### QuotaAmount

- **Field API Name:** `ssot__QuotaAmount__c`
- **Data Type:** DOUBLE
- **Description:** The revenue quota amount for an individual user or territory and for a specific period.

### QuotaAmt

- **Field API Name:** `ssot__QuotaAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the quota amt. Do not include currency symbols or commas.

### QuotaOwner

- **Field API Name:** `ssot__QuotaOwner__c`
- **Data Type:** TEXT
- **Description:** ID that identifies the quota owner.

### QuotaQuantity

- **Field API Name:** `ssot__QuotaQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity quota amount for an individual user and for a specific period. This field is available in API version 28.0 and later.

### SalesTerritoryId

- **Field API Name:** `ssot__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** The ID of the territory to forecast on. Maximum size is 15 characters.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity began.
