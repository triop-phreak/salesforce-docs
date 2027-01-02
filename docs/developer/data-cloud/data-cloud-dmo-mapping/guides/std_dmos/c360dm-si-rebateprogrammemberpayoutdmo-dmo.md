---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98fa1383cf5a599db7de137ac3a882866b6707e7f5c41f0f4738cceb46442819
title: Rebate Program Member Payout DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprogrammemberpayoutdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogrammemberpayoutdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4f79c9a26865ce7c19063bffd703f8cd400831f734d7cbf2852472f92be76b2
products:
  - Data 360
---
# Rebate Program Member Payout DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebateProgramMemberPayout_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **MemberId** has a FOREIGNKEY relationship with the [Rebate Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogrammemberdmo-dmo.md) `Id` field.
- **PaymentId** has a FOREIGNKEY relationship with the [Rebate Payment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebatepaymentdmo-dmo.md) `Id` field.
- **PeriodId** has a FOREIGNKEY relationship with the [Rebate Program Payout Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogrampayoutperioddmo-dmo.md) `Id` field.


## Fields

- [AccruedAmount](#accruedamount)
- [CalculatedRebateAmount](#calculatedrebateamount)
- [CalculationDate](#calculationdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalReferenceNumber](#externalreferencenumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_MemberId](#kq_memberid)
- [KQ_PaymentId](#kq_paymentid)
- [KQ_PeriodId](#kq_periodid)
- [MemberId](#memberid)
- [MemberPayoutName](#memberpayoutname)
- [PaymentId](#paymentid)
- [PayoutAmount](#payoutamount)
- [PeriodId](#periodid)
- [Status](#status)
- [TotalApprovedAdjustmentAmount](#totalapprovedadjustmentamount)
- [TotalCalculatedPayoutAmount](#totalcalculatedpayoutamount)
- [TotalRebateAmount](#totalrebateamount)

### AccruedAmount

- **Field API Name:** `AccruedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The payout amount accrued by the rebate program member.

### CalculatedRebateAmount

- **Field API Name:** `CalculatedRebateAmount__c`
- **Data Type:** CURRENCY
- **Description:** Total amount calculated

### CalculationDate

- **Field API Name:** `CalculationDate__c`
- **Data Type:** DATEONLY
- **Description:** Date on which the calculation happened

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** Audit Column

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

### ExternalReferenceNumber

- **Field API Name:** `ExternalReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** The reference number of a Member Payout, used in a data processing engine definition.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MemberId

- **Field API Name:** `KQ_MemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberId

### KQ_PaymentId

- **Field API Name:** `KQ_PaymentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PaymentId

### KQ_PeriodId

- **Field API Name:** `KQ_PeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PeriodId

### MemberId

- **Field API Name:** `MemberId__c`
- **Data Type:** TEXT
- **Description:** Program Member ID

### MemberPayoutName

- **Field API Name:** `MemberPayoutName__c`
- **Data Type:** TEXT
- **Description:** Name of the Member Payout

### PaymentId

- **Field API Name:** `PaymentId__c`
- **Data Type:** TEXT
- **Description:** Rebate Payment Id

### PayoutAmount

- **Field API Name:** `PayoutAmount__c`
- **Data Type:** CURRENCY
- **Description:** The total payout amount, including the base calculation and all adjustments.

### PeriodId

- **Field API Name:** `PeriodId__c`
- **Data Type:** TEXT
- **Description:** Period Id

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** Status of payout. READY FOR APPROVAL/APPROVED/REJECTED

### TotalApprovedAdjustmentAmount

- **Field API Name:** `TotalApprovedAdjustmentAmount__c`
- **Data Type:** CURRENCY
- **Description:** Summarized Payout Adjustment Amount

### TotalCalculatedPayoutAmount

- **Field API Name:** `TotalCalculatedPayoutAmount__c`
- **Data Type:** CURRENCY
- **Description:** The base payout amount as calculated, before any adjustments.

### TotalRebateAmount

- **Field API Name:** `TotalRebateAmount__c`
- **Data Type:** CURRENCY
- **Description:** Summarized Payout Amount
