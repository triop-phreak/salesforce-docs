---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d245dd80568f7c68088d04fbc6b4a54b5030a0529217dd67510e544430fd399d
title: Rbt Pgm Rbt Typ Payout Src Trxn DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-rbtpgmrbttyppayoutsrctrxndmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rbtpgmrbttyppayoutsrctrxndmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a718c7d8b66404419818cc27fb2435c941e4c805e355650a508f391fb02b738
products:
  - Data 360
---
# Rbt Pgm Rbt Typ Payout Src Trxn DMO

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RbtPgmRbtTypPayoutSrcTrxn_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RebateProgramId** has a FOREIGNKEY relationship with the [Rebate Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramdmo-dmo.md) `Id` field.
- **MemberId** has a FOREIGNKEY relationship with the [Rebate Program Member DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogrammemberdmo-dmo.md) `Id` field.
- **PayoutPeriodId** has a FOREIGNKEY relationship with the [Rebate Program Payout Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogrampayoutperioddmo-dmo.md) `Id` field.
- **RebateTypeId** has a FOREIGNKEY relationship with the [Rebate Program Rebate Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrebatetypedmo-dmo.md) `Id` field.
- **BenefitId** has a FOREIGNKEY relationship with the [Rebate Program Rbt Typ Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-rebateprogramrbttypbenefitdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [BenefitId](#benefitid)
- [BenefitName](#benefitname)
- [BenefitValueNumber](#benefitvaluenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CumulativeQualifierValueNumber](#cumulativequalifiervaluenumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDate](#effectivedate)
- [Id](#id)
- [InputDate](#inputdate)
- [InputValueNumber](#inputvaluenumber)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [MemberId](#memberid)
- [MemberName](#membername)
- [OutputCreatedDateTime](#outputcreateddatetime)
- [PayoutPeriodId](#payoutperiodid)
- [PayoutSourceRecIdentifier](#payoutsourcerecidentifier)
- [PeriodName](#periodname)
- [ProductId](#productid)
- [ProductName](#productname)
- [ReasonCode](#reasoncode)
- [RebateProgramId](#rebateprogramid)
- [RebateProgramName](#rebateprogramname)
- [RebateTypeId](#rebatetypeid)
- [RebateTypeName](#rebatetypename)
- [Status](#status)
- [TransactionIdentifier](#transactionidentifier)
- [TransactionNumber](#transactionnumber)
- [ValueNumber](#valuenumber)

### BenefitId

- **Field API Name:** `BenefitId__c`
- **Data Type:** TEXT
- **Description:** The specific benefit record that applies to this source item. A benefit defines a rate-threshold pair (e.g., 3% rebate for purchases over $10,000). Determines the rate used to compute the rebate value.

### BenefitName

- **Field API Name:** `BenefitName__c`
- **Data Type:** TEXT
- **Description:** Denormalized name of the benefit/tier stored on the source item for reporting and audit.

### BenefitValueNumber

- **Field API Name:** `BenefitValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Benefit Value applied for calculation of accrued amount

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CumulativeQualifierValueNumber

- **Field API Name:** `CumulativeQualifierValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Running cumulative total of the qualifier value up to and including this source item within the period. Used to evaluate stepped-rate or tiered rebate structures where the rate changes as the member crosses volume thresholds.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveDate

- **Field API Name:** `EffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** The business-effective date of the source Item when the calculation was done.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record

### InputDate

- **Field API Name:** `InputDate__c`
- **Data Type:** DATEONLY
- **Description:** Input Date or Activity Date of the transaction

### InputValueNumber

- **Field API Name:** `InputValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The raw qualifying value extracted from the source transaction (e.g., net invoice amount, units purchased, or revenue) before any rebate-specific transformations or rate applications.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** The current record is active or not

### MemberId

- **Field API Name:** `MemberId__c`
- **Data Type:** TEXT
- **Description:** The account (distributor, retailer, or other member) for whom this source item is being processed.

### MemberName

- **Field API Name:** `MemberName__c`
- **Data Type:** TEXT
- **Description:** Denormalized name of the member account stored on the source item for reporting and display.

### OutputCreatedDateTime

- **Field API Name:** `OutputCreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** System-generated timestamp recording when Accrual Output record was created by the rebate engine.

### PayoutPeriodId

- **Field API Name:** `PayoutPeriodId__c`
- **Data Type:** TEXT
- **Description:** The rebate calculation period (e.g., monthly, quarterly, or annual) to which this source item belongs.

### PayoutSourceRecIdentifier

- **Field API Name:** `PayoutSourceRecIdentifier__c`
- **Data Type:** TEXT
- **Description:** Reference number of the parent payout record (Program Rebate Type Payout) that this source item belongs to. Used for hierarchical linking, grouping, and reconciliation reporting across source items.

### PeriodName

- **Field API Name:** `PeriodName__c`
- **Data Type:** TEXT
- **Description:** Denormalized name of the rebate period stored on the source item for reporting.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** The product (SKU or product family) that qualifies for the rebate in this source item.

### ProductName

- **Field API Name:** `ProductName__c`
- **Data Type:** TEXT
- **Description:** Denormalized name of the product stored on the source item for line-item reporting.

### ReasonCode

- **Field API Name:** `ReasonCode__c`
- **Data Type:** TEXT
- **Description:** A reason code or free-text description indicating reason.

### RebateProgramId

- **Field API Name:** `RebateProgramId__c`
- **Data Type:** TEXT
- **Description:** The rebate program under which this source item's rebate is being calculated.

### RebateProgramName

- **Field API Name:** `RebateProgramName__c`
- **Data Type:** TEXT
- **Description:** Denormalized name of the rebate program stored on the source item for reporting and display.

### RebateTypeId

- **Field API Name:** `RebateTypeId__c`
- **Data Type:** TEXT
- **Description:** The type of rebate that governs how the calculation is performed for this source item. Defines the calculation method such as volume-based, growth-based, flat-rate, or tiered.

### RebateTypeName

- **Field API Name:** `RebateTypeName__c`
- **Data Type:** TEXT
- **Description:** Denormalized name of the rebate type stored on the source item.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The current processing status of this source item in the rebate calculation pipeline.

### TransactionIdentifier

- **Field API Name:** `TransactionIdentifier__c`
- **Data Type:** TEXT
- **Description:** Foreign key to the originating source transaction (e.g., invoice, sales order, or credit memo) that generated this rebate source item.

### TransactionNumber

- **Field API Name:** `TransactionNumber__c`
- **Data Type:** TEXT
- **Description:** Human-readable number of the source transaction copied from the transaction record.

### ValueNumber

- **Field API Name:** `ValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The accrued amount for this source Item
