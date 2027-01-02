---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edb06258fece62afb6aa5aba60775c0c62135d0bce1a6354f65118f8b89bfdc7
title: Rebate Program Payout Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprogrampayoutperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogrampayoutperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eda10704fd446275e4ba521c330885aaa89f2b6720efc9e9cdce03b5fd349140
products:
  - Data 360
---
# Rebate Program Payout Period DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebateProgramPayoutPeriod_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RebateProgramId** has a FOREIGNKEY relationship with the [Rebate Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RebateProgramId](#kq_rebateprogramid)
- [LastCalculationDate](#lastcalculationdate)
- [PayoutCalculationDate](#payoutcalculationdate)
- [PayoutPeriodName](#payoutperiodname)
- [RebateProgramId](#rebateprogramid)
- [StartDate](#startdate)
- [Status](#status)
- [TransactionGracePeriodDate](#transactiongraceperioddate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Audit Column

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** End date of the period

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RebateProgramId

- **Field API Name:** `KQ_RebateProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RebateProgramId

### LastCalculationDate

- **Field API Name:** `LastCalculationDate__c`
- **Data Type:** DATEONLY
- **Description:** Last date on which the rebate amount calculation for that period for all the relevant aggregate records was completed successfully.

### PayoutCalculationDate

- **Field API Name:** `PayoutCalculationDate__c`
- **Data Type:** DATEONLY
- **Description:** Date on which the payment calculation is done for the period

### PayoutPeriodName

- **Field API Name:** `PayoutPeriodName__c`
- **Data Type:** TEXT
- **Description:** Name of the Period

### RebateProgramId

- **Field API Name:** `RebateProgramId__c`
- **Data Type:** TEXT
- **Description:** Rebate Program Identifier

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Start date of the period

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Used to track if a payout period is active or inactive.

### TransactionGracePeriodDate

- **Field API Name:** `TransactionGracePeriodDate__c`
- **Data Type:** DATEONLY
- **Description:** Cut off date before which the transactions are accepted for the period
