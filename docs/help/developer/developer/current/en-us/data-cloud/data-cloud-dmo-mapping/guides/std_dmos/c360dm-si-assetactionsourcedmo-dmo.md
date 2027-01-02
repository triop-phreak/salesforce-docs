---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d648e779095b8c2abe4d2b67558065e3c6cedd1d99aada1f1b1dbe164fe675ce
title: Asset Action Source DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assetactionsourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetactionsourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31ce06c03018a02dcf0c3d5feee31f6fbaaf0006ed071f4b7231ede905da4b9f
products:
  - Data 360
---
# Asset Action Source DMO

## Object Properties

**Object API Name:** `ssot__AssetActionSource__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SalesModelId** has a FOREIGNKEY relationship with the [Sales Model DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesmodeldmo-dmo.md) `Id` field.


## Fields

- [ActualTaxAmout](#actualtaxamout)
- [AdjustmentAmount](#adjustmentamount)
- [AssetSalesActionId](#assetsalesactionid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [EstimatedTaxAmount](#estimatedtaxamount)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SalesModelId](#kq_salesmodelid)
- [ListPriceAmount](#listpriceamount)
- [Name](#name)
- [NetUnitPriceAmount](#netunitpriceamount)
- [PeriodBoundaryStartMonth](#periodboundarystartmonth)
- [ProductAmount](#productamount)
- [Quantity](#quantity)
- [ReferenceObjectId](#referenceobjectid)
- [SalesModelId](#salesmodelid)
- [StartDateTime](#startdatetime)
- [TransactionDateTime](#transactiondatetime)

### ActualTaxAmout

- **Field API Name:** `ssot__ActualTaxAmout__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the actual tax amout. Do not include currency symbols or commas.

### AdjustmentAmount

- **Field API Name:** `ssot__AdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Monetary amount of any adjustment applied to the record.

### AssetSalesActionId

- **Field API Name:** `ssot__AssetSalesActionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the end date time.

### EstimatedTaxAmount

- **Field API Name:** `ssot__EstimatedTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the estimated tax amount. Do not include currency symbols or commas.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SalesModelId

- **Field API Name:** `KQ_SalesModelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesModelId

### ListPriceAmount

- **Field API Name:** `ssot__ListPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the list price amount. Do not include currency symbols or commas.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### NetUnitPriceAmount

- **Field API Name:** `ssot__NetUnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the net unit price amount. Do not include currency symbols or commas.

### PeriodBoundaryStartMonth

- **Field API Name:** `ssot__PeriodBoundaryStartMonth__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the period boundary start month.

### ProductAmount

- **Field API Name:** `ssot__ProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the product amount. Do not include currency symbols or commas.

### Quantity

- **Field API Name:** `ssot__Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### ReferenceObjectId

- **Field API Name:** `ssot__ReferenceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SalesModelId

- **Field API Name:** `ssot__SalesModelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the start date time.

### TransactionDateTime

- **Field API Name:** `ssot__TransactionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the transaction date time.
