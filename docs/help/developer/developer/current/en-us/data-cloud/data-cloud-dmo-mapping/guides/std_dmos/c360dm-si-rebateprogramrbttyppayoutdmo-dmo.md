---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2c326bdb915f7e33d7397390003507b437cc93fcbb2727df53aa97b459d9fa5
title: Rebate Program Rbt Typ Payout DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprogramrbttyppayoutdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrbttyppayoutdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a50a5287237b77e2c7c1fcf4ce6fb073e7247230bcd8e34f3166f4e04e06538e
products:
  - Data 360
---
# Rebate Program Rbt Typ Payout DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebateProgramRbtTypPayout_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramRebateTypeId** has a FOREIGNKEY relationship with the [Rebate Program Rebate Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrebatetypedmo-dmo.md) `Id` field.
- **RebateProgramMemberPayoutId** has a FOREIGNKEY relationship with the [Rebate Program Member Payout DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogrammemberpayoutdmo-dmo.md) `Id` field.


## Fields

- [AccruedAmount](#accruedamount)
- [CalculatedPayoutAmount](#calculatedpayoutamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProgramRebateTypeId](#kq_programrebatetypeid)
- [KQ_RebateProgramMemberPayoutId](#kq_rebateprogrammemberpayoutid)
- [ProgramRebateTypeId](#programrebatetypeid)
- [RebateAmount](#rebateamount)
- [RebateProgramMemberPayoutId](#rebateprogrammemberpayoutid)
- [RebateTypePayoutName](#rebatetypepayoutname)
- [TotalBenefitQualifierValueNumber](#totalbenefitqualifiervaluenumber)
- [TotalMeasureValueNumber](#totalmeasurevaluenumber)
- [TotalPayoutAmount](#totalpayoutamount)
- [TotalPriorPeriodAdjAmount](#totalpriorperiodadjamount)
- [TotalRateAdjustedAmount](#totalrateadjustedamount)
- [TotPriorPeriodRateAdjAmt](#totpriorperiodrateadjamt)

### AccruedAmount

- **Field API Name:** `AccruedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The accrued amount for the program rebate type payout.

### CalculatedPayoutAmount

- **Field API Name:** `CalculatedPayoutAmount__c`
- **Data Type:** CURRENCY
- **Description:** The rebate amount calculated for the rebate type.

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

### KQ_ProgramRebateTypeId

- **Field API Name:** `KQ_ProgramRebateTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramRebateTypeId

### KQ_RebateProgramMemberPayoutId

- **Field API Name:** `KQ_RebateProgramMemberPayoutId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RebateProgramMemberPayoutId

### ProgramRebateTypeId

- **Field API Name:** `ProgramRebateTypeId__c`
- **Data Type:** TEXT
- **Description:** Program Rebate Type Identifier

### RebateAmount

- **Field API Name:** `RebateAmount__c`
- **Data Type:** CURRENCY
- **Description:** Payout Amount for a Rebate Type

### RebateProgramMemberPayoutId

- **Field API Name:** `RebateProgramMemberPayoutId__c`
- **Data Type:** TEXT
- **Description:** RebateProgramMemberPayoutID

### RebateTypePayoutName

- **Field API Name:** `RebateTypePayoutName__c`
- **Data Type:** TEXT
- **Description:** Name of the Type Payout

### TotalBenefitQualifierValueNumber

- **Field API Name:** `TotalBenefitQualifierValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Roll-up summary for the Qualifying Revenue attribute from the Program Rebate Type Payout Source entity.

### TotalMeasureValueNumber

- **Field API Name:** `TotalMeasureValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Roll-up summary for the Revenue Attained attribute from the Program Rebate Type Payout Source entity.

### TotalPayoutAmount

- **Field API Name:** `TotalPayoutAmount__c`
- **Data Type:** CURRENCY
- **Description:** The total rebate amount for this rebate type, including all approved rate adjustments.

### TotalPriorPeriodAdjAmount

- **Field API Name:** `TotalPriorPeriodAdjAmount__c`
- **Data Type:** CURRENCY
- **Description:** The total amount of adjustments carried over from a previous payout period to be applied to this payout.

### TotalRateAdjustedAmount

- **Field API Name:** `TotalRateAdjustedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The total amount of adjustments due to rate changes applied to this rebate type payout.

### TotPriorPeriodRateAdjAmt

- **Field API Name:** `TotPriorPeriodRateAdjAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total amount of rate adjustments carried over from a previous payout period.
