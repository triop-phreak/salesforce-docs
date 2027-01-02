---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 385002f9d90c20a40166b2ecfe6c393c5962e3412a8c41f299174138b02729e0
title: Gift Designation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftdesignationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftdesignationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c242686967e5fb5c858371fda9b4c9d56525070ebd868a3ec4eecced93bee8b0
products:
  - Data 360
---
# Gift Designation DMO

A fund or purpose that a donor's gift can be designated to.

## Object Properties

**Object API Name:** `ssot__GiftDesignation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AverageTransactionAmount](#averagetransactionamount)
- [CapitalPurpose](#capitalpurpose)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentOperationsPurpose](#currentoperationspurpose)
- [CurrentYearTransactionCount](#currentyeartransactioncount)
- [CurrentYearTrxnAmount](#currentyeartrxnamount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FirstPaidTransactionDate](#firstpaidtransactiondate)
- [FirstPaidTransactionDt](#firstpaidtransactiondt)
- [HighestTransactionAmount](#highesttransactionamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [LastPaidTransactionDate](#lastpaidtransactiondate)
- [LastPaidTransactionDt](#lastpaidtransactiondt)
- [LastTwoYearTrxnAmount](#lasttwoyeartrxnamount)
- [LastTwoYearTrxnCount](#lasttwoyeartrxncount)
- [LastYearTransactionCount](#lastyeartransactioncount)
- [LastYearTrxnAmount](#lastyeartrxnamount)
- [LowestTransactionAmount](#lowesttransactionamount)
- [Name](#name)
- [TotalTransactionAmount](#totaltransactionamount)
- [TotalTransactionCount](#totaltransactioncount)

### AverageTransactionAmount

- **Field API Name:** `ssot__AverageTransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The average value of all paid gift transactions associated with this gift designation.

### CapitalPurpose

- **Field API Name:** `ssot__CapitalPurpose__c`
- **Data Type:** TEXT
- **Description:** The capital purpose for the gift designation. Example values include Property, Buildings, and Equipment, Endowment: Income Unrestricted, Endowment: Income Restricted.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentOperationsPurpose

- **Field API Name:** `ssot__CurrentOperationsPurpose__c`
- **Data Type:** TEXT
- **Description:** The current operations purpose for the gift designation. Example values include Unrestricted, Academic, Faculty/Staff Compensation.

### CurrentYearTransactionCount

- **Field API Name:** `ssot__CurrentYearTransactionCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the current year's paid transactions that are associated with the gift designation.

### CurrentYearTrxnAmount

- **Field API Name:** `ssot__CurrentYearTrxnAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of current calendar year's transactions that are associated with the gift designation.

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
- **Description:** The description about the gift designation.

### FirstPaidTransactionDate

- **Field API Name:** `ssot__FirstPaidTransactionDate__c`
- **Data Type:** DATETIME
- **Description:** The date of the first paid gift transaction for the designation.

### FirstPaidTransactionDt

- **Field API Name:** `FirstPaidTransactionDt__c`
- **Data Type:** DATEONLY
- **Description:** The first paid transaction date of the gift designation, without a time component.

### HighestTransactionAmount

- **Field API Name:** `ssot__HighestTransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The highest transaction amount associated with the gift designation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GiftDesignation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether the gift designation is currently active.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastPaidTransactionDate

- **Field API Name:** `ssot__LastPaidTransactionDate__c`
- **Data Type:** DATETIME
- **Description:** The date of the most recent paid gift transaction for the designation.

### LastPaidTransactionDt

- **Field API Name:** `LastPaidTransactionDt__c`
- **Data Type:** DATEONLY
- **Description:** The last paid transaction date of the gift designation, without a time component.

### LastTwoYearTrxnAmount

- **Field API Name:** `ssot__LastTwoYearTrxnAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of last two years' transactions that are associated with the gift designation.

### LastTwoYearTrxnCount

- **Field API Name:** `ssot__LastTwoYearTrxnCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of the last two years' paid transactions that are associated with the gift designation.

### LastYearTransactionCount

- **Field API Name:** `ssot__LastYearTransactionCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of last year's paid transactions that are associated with the gift designation.

### LastYearTrxnAmount

- **Field API Name:** `ssot__LastYearTrxnAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of previous calendar year's transactions that are associated with the gift designation.

### LowestTransactionAmount

- **Field API Name:** `ssot__LowestTransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The lowest paid transaction amount associated with the gift designation.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the gift designation.

### TotalTransactionAmount

- **Field API Name:** `ssot__TotalTransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total transaction amount that's associated with the gift designation.

### TotalTransactionCount

- **Field API Name:** `ssot__TotalTransactionCount__c`
- **Data Type:** DOUBLE
- **Description:** The total count of paid transactions associated with the gift designation.
