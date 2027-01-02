---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc8f8625522cad32bea15732b730d4ed2926e59e023902f43ce0ec2c3a92cb17
title: Rebate Program Rbt Typ Payout Src DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rebateprogramrbttyppayoutsrcdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrbttyppayoutsrcdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 109d7e66d0554f82b3aa7bf7195cc2d214e9650adc3ab3e8e9fcc4aab6d32ef0
products:
  - Data 360
---
# Rebate Program Rbt Typ Payout Src DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RebateProgramRbtTypPayoutSrc_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MemberId** has a FOREIGNKEY relationship with the [Rebate Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogrammemberdmo-dmo.md) `Id` field.
- **ProgramRebateTypeBenefitId** has a FOREIGNKEY relationship with the [Rebate Program Rbt Typ Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrbttypbenefitdmo-dmo.md) `Id` field.
- **ProgramRebateTypePayoutId** has a FOREIGNKEY relationship with the [Rebate Program Rbt Typ Payout DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrbttyppayoutdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [AccrualRate](#accrualrate)
- [AccruedAmount](#accruedamount)
- [BenefitQualifierValueNumber](#benefitqualifiervaluenumber)
- [BenefitValueNumber](#benefitvaluenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalReferenceNumber](#externalreferencenumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_MemberId](#kq_memberid)
- [KQ_ProductId](#kq_productid)
- [KQ_ProgramRebateTypeBenefitId](#kq_programrebatetypebenefitid)
- [KQ_ProgramRebateTypePayoutId](#kq_programrebatetypepayoutid)
- [MeasureValueNumber](#measurevaluenumber)
- [MemberId](#memberid)
- [PayoutAmount](#payoutamount)
- [PayoutSrcName](#payoutsrcname)
- [PriorPeriodAdjustedAmount](#priorperiodadjustedamount)
- [PriorPeriodRateAdjustedAmount](#priorperiodrateadjustedamount)
- [ProductId](#productid)
- [ProgramRebateTypeBenefitId](#programrebatetypebenefitid)
- [ProgramRebateTypePayoutId](#programrebatetypepayoutid)
- [RateAdjustedAmount](#rateadjustedamount)
- [RebateAmount](#rebateamount)

### AccrualRate

- **Field API Name:** `AccrualRate__c`
- **Data Type:** DOUBLE
- **Description:** The accrual rate for the program rebate type payout source.

### AccruedAmount

- **Field API Name:** `AccruedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The accrued amount for the program rebate type payout source.

### BenefitQualifierValueNumber

- **Field API Name:** `BenefitQualifierValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Value of the attribute from the aggregate object which is setup as Benefit Qualifier

### BenefitValueNumber

- **Field API Name:** `BenefitValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Rebate benefit value for the tier E.g. 3%, 3000$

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

### ExternalReferenceNumber

- **Field API Name:** `ExternalReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** The reference number of a Rebate Type Payout Source, used in a data processing engine definition.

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

### KQ_MemberId

- **Field API Name:** `KQ_MemberId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MemberId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ProgramRebateTypeBenefitId

- **Field API Name:** `KQ_ProgramRebateTypeBenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramRebateTypeBenefitId

### KQ_ProgramRebateTypePayoutId

- **Field API Name:** `KQ_ProgramRebateTypePayoutId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramRebateTypePayoutId

### MeasureValueNumber

- **Field API Name:** `MeasureValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Value of the attribute from the aggregate object which is setup as Measure Field

### MemberId

- **Field API Name:** `MemberId__c`
- **Data Type:** TEXT
- **Description:** Member Identifier

### PayoutAmount

- **Field API Name:** `PayoutAmount__c`
- **Data Type:** CURRENCY
- **Description:** The base rebate amount calculated by the system before any rate adjustments are applied.

### PayoutSrcName

- **Field API Name:** `PayoutSrcName__c`
- **Data Type:** TEXT
- **Description:** Name of the Source

### PriorPeriodAdjustedAmount

- **Field API Name:** `PriorPeriodAdjustedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The adjustment amount carried over from a previous payout period and applied to this specific payout source record.

### PriorPeriodRateAdjustedAmount

- **Field API Name:** `PriorPeriodRateAdjustedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The adjustment amount carried over from a previous payout period and applied to this specific payout source record based on a rate change in benefit.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The product associated with this rebate type payout source for traceability at the item level.

### ProgramRebateTypeBenefitId

- **Field API Name:** `ProgramRebateTypeBenefitId__c`
- **Data Type:** TEXT
- **Description:** Program Rebate Type Benefit Identifier

### ProgramRebateTypePayoutId

- **Field API Name:** `ProgramRebateTypePayoutId__c`
- **Data Type:** TEXT
- **Description:** Program Rebate Type Payout Identifer

### RateAdjustedAmount

- **Field API Name:** `RateAdjustedAmount__c`
- **Data Type:** CURRENCY
- **Description:** The total amount of adjustments due to rate changes applied to this source record.

### RebateAmount

- **Field API Name:** `RebateAmount__c`
- **Data Type:** CURRENCY
- **Description:** Rebate Amount calculated by invocable actions
