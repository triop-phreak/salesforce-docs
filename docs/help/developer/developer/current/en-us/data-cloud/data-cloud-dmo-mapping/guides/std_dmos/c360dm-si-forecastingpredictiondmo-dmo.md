---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 254726e66799681d3a5e5c8bda4f3ff019ece4f3ffb5374de594f84549778c53
title: Forecasting Prediction DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-forecastingpredictiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-forecastingpredictiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1427a9cc0cdcc5fc4a67a0f43ceeffbf0047e0c6b3c9e1b0b56acdb982d16b1a
products:
  - Data 360
---
# Forecasting Prediction DMO

## Object Properties

**Object API Name:** `ssot__ForecastingPrediction__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** ID  

## Fields

- [Amount](#amount)
- [Amt](#amt)
- [BusinessPeriodId](#businessperiodid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ForecastingTypeId](#forecastingtypeid)
- [ForecastOwnerId](#forecastownerid)
- [HigherBoundAmount](#higherboundamount)
- [HigherBoundAmt](#higherboundamt)
- [HigherBoundQuantity](#higherboundquantity)
- [ID](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LowerBoundAmount](#lowerboundamount)
- [LowerBoundAmt](#lowerboundamt)
- [LowerBoundQuantity](#lowerboundquantity)
- [Name](#name)
- [PrevPredictionAmount](#prevpredictionamount)
- [PrevPredictionAmt](#prevpredictionamt)
- [PrevPredictionChangeDate](#prevpredictionchangedate)
- [ProductFamily](#productfamily)
- [Quantity](#quantity)
- [StartDate](#startdate)

### Amount

- **Field API Name:** `ssot__Amount__c`
- **Data Type:** DOUBLE
- **Description:** Required. The  amount for the forecasting prediction.

### Amt

- **Field API Name:** `ssot__Amt__c`
- **Data Type:** CURRENCY
- **Description:** Required. The  amount for the forecasting prediction.

### BusinessPeriodId

- **Field API Name:** `ssot__BusinessPeriodId__c`
- **Data Type:** TEXT
- **Description:** Lookup to Period entity.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ForecastingTypeId

- **Field API Name:** `ssot__ForecastingTypeId__c`
- **Data Type:** TEXT
- **Description:** Lookup to the ForecastingType.

### ForecastOwnerId

- **Field API Name:** `ssot__ForecastOwnerId__c`
- **Data Type:** TEXT
- **Description:** Forecast owner, prediction made on that person.

### HigherBoundAmount

- **Field API Name:** `ssot__HigherBoundAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. The higher bound amount for the forecasting prediction.

### HigherBoundAmt

- **Field API Name:** `ssot__HigherBoundAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the higher bound amt. Do not include currency symbols or commas.

### HigherBoundQuantity

- **Field API Name:** `ssot__HigherBoundQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the forecasting prediction quantity.

### ID

- **Field API Name:** `ssot__ID__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LowerBoundAmount

- **Field API Name:** `ssot__LowerBoundAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. The lower bound amount for the forecasting prediction.

### LowerBoundAmt

- **Field API Name:** `ssot__LowerBoundAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the lower bound amt. Do not include currency symbols or commas.

### LowerBoundQuantity

- **Field API Name:** `ssot__LowerBoundQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the forecasting prediction quantity.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of Forecasting Prediction.

### PrevPredictionAmount

- **Field API Name:** `ssot__PrevPredictionAmount__c`
- **Data Type:** DOUBLE
- **Description:** Previous predicted amount.  This looks to be a historical value use-case.

### PrevPredictionAmt

- **Field API Name:** `ssot__PrevPredictionAmt__c`
- **Data Type:** CURRENCY
- **Description:** Previous predicted amount.  This looks to be a historical value use-case.

### PrevPredictionChangeDate

- **Field API Name:** `ssot__PrevPredictionChangeDate__c`
- **Data Type:** DATEONLY
- **Description:** Previous prediction generation date.  This looks to be a historical value use-case.

### ProductFamily

- **Field API Name:** `ssot__ProductFamily__c`
- **Data Type:** TEXT
- **Description:** The product family grouping when product‑based forecasting is used.

### Quantity

- **Field API Name:** `ssot__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the forecasting prediction quantity.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Derived Date value from Period.
