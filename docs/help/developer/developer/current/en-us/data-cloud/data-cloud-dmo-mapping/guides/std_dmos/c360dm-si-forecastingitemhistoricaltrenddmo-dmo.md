---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 930b556dc75299c5fa4867bf74de6bc8c3a5c175f3d5f28caf2dcce92c01d994
title: Forecasting Item Historical Trend DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-forecastingitemhistoricaltrenddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-forecastingitemhistoricaltrenddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c987c551a9d51b9d17d73db4e1b23715614d599340e5c9844602f075272ac6bd
products:
  - Data 360
---
# Forecasting Item Historical Trend DMO

## Object Properties

**Object API Name:** `ssot__ForecastingItemHistoricalTrend__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ForecastingItemId](#forecastingitemid)
- [HistoricalForecastAmount](#historicalforecastamount)
- [HistoricalForecastAmt](#historicalforecastamt)
- [HistoricalForecastQuantity](#historicalforecastquantity)
- [HistoricalOwnerOnlyAmount](#historicalowneronlyamount)
- [HistoricalOwnerOnlyAmt](#historicalowneronlyamt)
- [HistoricalOwnerOnlyQuantity](#historicalowneronlyquantity)
- [HistoricalWithoutAdjustmentsAmount](#historicalwithoutadjustmentsamount)
- [HistoricalWithoutAdjustmentsAmt](#historicalwithoutadjustmentsamt)
- [HistoricalWithoutAdjustmentsQuantity](#historicalwithoutadjustmentsquantity)
- [HistoricalWithoutManagerAdjAmount](#historicalwithoutmanageradjamount)
- [HistoricalWithoutManagerAdjAmt](#historicalwithoutmanageradjamt)
- [HistoricalWithoutManagerAdjQuantity](#historicalwithoutmanageradjquantity)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeleted](#isdeleted)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PriorForecastAmount](#priorforecastamount)
- [PriorForecastAmt](#priorforecastamt)
- [PriorForecastQuantity](#priorforecastquantity)
- [PriorOwnerOnlyAmount](#priorowneronlyamount)
- [PriorOwnerOnlyAmt](#priorowneronlyamt)
- [PriorOwnerOnlyQuantity](#priorowneronlyquantity)
- [PriorWithoutAdjustmentsAmount](#priorwithoutadjustmentsamount)
- [PriorWithoutAdjustmentsAmt](#priorwithoutadjustmentsamt)
- [PriorWithoutAdjustmentsQuantity](#priorwithoutadjustmentsquantity)
- [PriorWithoutManagerAdjustmentAmount](#priorwithoutmanageradjustmentamount)
- [PriorWithoutManagerAdjustmentAmt](#priorwithoutmanageradjustmentamt)
- [PriorWithoutManagerAdjustmentQuantity](#priorwithoutmanageradjustmentquantity)
- [SystemModstamp](#systemmodstamp)
- [ValidFromDateTime](#validfromdatetime)
- [ValidToDateTime](#validtodatetime)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** Required. The user who created the record. Maximum size is 255 characters.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Created Date.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ForecastingItemId

- **Field API Name:** `ssot__ForecastingItemId__c`
- **Data Type:** TEXT
- **Description:** Required. This is a One to One (1:1) relationship field. ForecastingItemHistoricalTrends is the relationship name and Forecasting Item is the referenced object. Maximum size is 15 characters.

### HistoricalForecastAmount

- **Field API Name:** `ssot__HistoricalForecastAmount__c`
- **Data Type:** DOUBLE
- **Description:** The historical forecast amount for the forecasting item historical trend.

### HistoricalForecastAmt

- **Field API Name:** `ssot__HistoricalForecastAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the historical forecast amt. Do not include currency symbols or commas.

### HistoricalForecastQuantity

- **Field API Name:** `ssot__HistoricalForecastQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the forecasting item historical trend quantity.

### HistoricalOwnerOnlyAmount

- **Field API Name:** `ssot__HistoricalOwnerOnlyAmount__c`
- **Data Type:** DOUBLE
- **Description:** Owner Only Amount (Historical).

### HistoricalOwnerOnlyAmt

- **Field API Name:** `ssot__HistoricalOwnerOnlyAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the historical owner only amt. Do not include currency symbols or commas.

### HistoricalOwnerOnlyQuantity

- **Field API Name:** `ssot__HistoricalOwnerOnlyQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Owner Only Quantity (Historical).

### HistoricalWithoutAdjustmentsAmount

- **Field API Name:** `ssot__HistoricalWithoutAdjustmentsAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount WO Adj (Historical).

### HistoricalWithoutAdjustmentsAmt

- **Field API Name:** `ssot__HistoricalWithoutAdjustmentsAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the historical without adjustments amt. Do not include currency symbols or commas.

### HistoricalWithoutAdjustmentsQuantity

- **Field API Name:** `ssot__HistoricalWithoutAdjustmentsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity WO Adj (Historical).

### HistoricalWithoutManagerAdjAmount

- **Field API Name:** `ssot__HistoricalWithoutManagerAdjAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount WO Manager Adj (Historical).

### HistoricalWithoutManagerAdjAmt

- **Field API Name:** `ssot__HistoricalWithoutManagerAdjAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the historical without manager adj amt. Do not include currency symbols or commas.

### HistoricalWithoutManagerAdjQuantity

- **Field API Name:** `ssot__HistoricalWithoutManagerAdjQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity WO Manager Adj (Historical).

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Historical Data Table Id.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDeleted

- **Field API Name:** `ssot__IsDeleted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the forecasting item historical trend is deleted (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of Forecasting Item Historical Trend.

### PriorForecastAmount

- **Field API Name:** `ssot__PriorForecastAmount__c`
- **Data Type:** DOUBLE
- **Description:** The prior forecast amount for the forecasting item historical trend.

### PriorForecastAmt

- **Field API Name:** `ssot__PriorForecastAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the prior forecast amt. Do not include currency symbols or commas.

### PriorForecastQuantity

- **Field API Name:** `ssot__PriorForecastQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the forecasting item historical trend quantity.

### PriorOwnerOnlyAmount

- **Field API Name:** `ssot__PriorOwnerOnlyAmount__c`
- **Data Type:** DOUBLE
- **Description:** Owner Only Amount (Prior).

### PriorOwnerOnlyAmt

- **Field API Name:** `ssot__PriorOwnerOnlyAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the prior owner only amt. Do not include currency symbols or commas.

### PriorOwnerOnlyQuantity

- **Field API Name:** `ssot__PriorOwnerOnlyQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Owner Only Quantity (Prior).

### PriorWithoutAdjustmentsAmount

- **Field API Name:** `ssot__PriorWithoutAdjustmentsAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount WO Adj (Prior).

### PriorWithoutAdjustmentsAmt

- **Field API Name:** `ssot__PriorWithoutAdjustmentsAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the prior without adjustments amt. Do not include currency symbols or commas.

### PriorWithoutAdjustmentsQuantity

- **Field API Name:** `ssot__PriorWithoutAdjustmentsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity WO Adj (Prior).

### PriorWithoutManagerAdjustmentAmount

- **Field API Name:** `ssot__PriorWithoutManagerAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount WO Manager Adj (Prior).

### PriorWithoutManagerAdjustmentAmt

- **Field API Name:** `ssot__PriorWithoutManagerAdjustmentAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the prior without manager adjustment amt. Do not include currency symbols or commas.

### PriorWithoutManagerAdjustmentQuantity

- **Field API Name:** `ssot__PriorWithoutManagerAdjustmentQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity WO Manager Adj (Prior).

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Required. The date and time of the last system modification.

### ValidFromDateTime

- **Field API Name:** `ssot__ValidFromDateTime__c`
- **Data Type:** DATETIME
- **Description:** Valid From.

### ValidToDateTime

- **Field API Name:** `ssot__ValidToDateTime__c`
- **Data Type:** DATETIME
- **Description:** Valid To.
