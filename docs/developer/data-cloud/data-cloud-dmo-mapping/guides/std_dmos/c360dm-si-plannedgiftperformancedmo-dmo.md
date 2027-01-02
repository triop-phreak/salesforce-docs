---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f107fcc22b1ed3b3f7b8c7710570785ba4167fead53e91de33bc0b1364e4b808
title: Planned Gift Performance DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-plannedgiftperformancedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-plannedgiftperformancedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0204ea57fc4b9454ef6b4e0b2a9a924ff7e0bc208133dde28fec510303640131
products:
  - Data 360
---
# Planned Gift Performance DMO

The performance of a planned gift over time, including returns, expenses, and net value.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PlannedGiftPerformance_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PlannedGiftId** has a FOREIGNKEY relationship with the [Planned Gift DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-plannedgiftdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExpensesAmt](#expensesamt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvestmentReturnRate](#investmentreturnrate)
- [KQ_Id](#kq_id)
- [KQ_PlannedGiftId](#kq_plannedgiftid)
- [NetValueAmt](#netvalueamt)
- [PayoutRate](#payoutrate)
- [PayoutStartDate](#payoutstartdate)
- [PlannedGiftId](#plannedgiftid)
- [PlannedGiftPerformanceName](#plannedgiftperformancename)
- [StartDate](#startdate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExpensesAmt

- **Field API Name:** `ExpensesAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total management expense associated with the planned gift.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvestmentReturnRate

- **Field API Name:** `InvestmentReturnRate__c`
- **Data Type:** PERCENT
- **Description:** The investment return rate associated with the planned gift.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PlannedGiftId

- **Field API Name:** `KQ_PlannedGiftId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PlannedGiftId

### NetValueAmt

- **Field API Name:** `NetValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** The value of the planned gift after accounting for expenses and payouts.

### PayoutRate

- **Field API Name:** `PayoutRate__c`
- **Data Type:** PERCENT
- **Description:** The rate at which payouts are made to beneficiaries of the planned gift.

### PayoutStartDate

- **Field API Name:** `PayoutStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of payouts to beneficiaries from the planned gift.

### PlannedGiftId

- **Field API Name:** `PlannedGiftId__c`
- **Data Type:** TEXT
- **Description:** The planned gift associated with the performance record.

### PlannedGiftPerformanceName

- **Field API Name:** `PlannedGiftPerformanceName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the planned gift performance.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of performance tracking for the planned gift.
