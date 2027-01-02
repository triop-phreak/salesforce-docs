---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9971ea0fd798ff5836f191b4aee75646f253aadfded26fb038a28d98a01228b
title: Gift Actuarial Entry DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftactuarialentrydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftactuarialentrydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c29f1e2717757a9bb12075003b4142da27884cc8db53267ae385278e25660bf
products:
  - Data 360
---
# Gift Actuarial Entry DMO

Represents the foundational data for calculating the future value of a planned gift, including life expectancy and discount rates.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GiftActuarialEntry_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ActuarialMethod](#actuarialmethod)
- [AdjustmentFactorNumber](#adjustmentfactornumber)
- [AgeInYearsNumber](#ageinyearsnumber)
- [AnnuityFactorNumber](#annuityfactornumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommutationFactorNumber](#commutationfactornumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiscountFactorNumber](#discountfactornumber)
- [DurationInYearsNumber](#durationinyearsnumber)
- [EndDate](#enddate)
- [ExpectancyNumber](#expectancynumber)
- [GiftActuarialEntryName](#giftactuarialentryname)
- [Id](#id)
- [IncomeInterestNumber](#incomeinterestnumber)
- [InterestRatePercent](#interestratepercent)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [MonthsToAnnualPayoutNumber](#monthstoannualpayoutnumber)
- [OlderAgeInYearsNumber](#olderageinyearsnumber)
- [PaymentFrequencyText](#paymentfrequencytext)
- [PayoutRateNumber](#payoutratenumber)
- [RemainderFactorNumber](#remainderfactornumber)
- [SourceName](#sourcename)
- [StartDate](#startdate)
- [TitleName](#titlename)
- [ValuationFactorName](#valuationfactorname)
- [VersionText](#versiontext)
- [YoungerAgeInYearsNumber](#youngerageinyearsnumber)

### ActuarialMethod

- **Field API Name:** `ActuarialMethod__c`
- **Data Type:** TEXT
- **Description:** Specifies the actuarial method of the actuarial entry.

### AdjustmentFactorNumber

- **Field API Name:** `AdjustmentFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The factor used to adjust annuities based on the payment frequency of the actuarial entry.

### AgeInYearsNumber

- **Field API Name:** `AgeInYearsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The age in years of the person related to the actuarial entry.

### AnnuityFactorNumber

- **Field API Name:** `AnnuityFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The factor used to calculate the annuities of the actuarial entry.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommutationFactorNumber

- **Field API Name:** `CommutationFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The commutation factor used to calculate the annuities and current values of the actuarial entry.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiscountFactorNumber

- **Field API Name:** `DiscountFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The factor used to calculate the applicable discount for the actuarial entry.

### DurationInYearsNumber

- **Field API Name:** `DurationInYearsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The time in years for which the actuarial entry applies.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date after which the actuarial entry stops being in effect.

### ExpectancyNumber

- **Field API Name:** `ExpectancyNumber__c`
- **Data Type:** DOUBLE
- **Description:** The life expectancy in years based on the actuarial model of the actuarial entry.

### GiftActuarialEntryName

- **Field API Name:** `GiftActuarialEntryName__c`
- **Data Type:** TEXT
- **Description:** The name of the Gift Actuarial Entry

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### IncomeInterestNumber

- **Field API Name:** `IncomeInterestNumber__c`
- **Data Type:** DOUBLE
- **Description:** The interest gained on the income of the person related to the actuarial entry.

### InterestRatePercent

- **Field API Name:** `InterestRatePercent__c`
- **Data Type:** PERCENT
- **Description:** The interest rate percentage of the actuarial entry.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the actuarial entry is active (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MonthsToAnnualPayoutNumber

- **Field API Name:** `MonthsToAnnualPayoutNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of months before the annual payout of the actuarial entry.

### OlderAgeInYearsNumber

- **Field API Name:** `OlderAgeInYearsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The older age in years among two individuals.

### PaymentFrequencyText

- **Field API Name:** `PaymentFrequencyText__c`
- **Data Type:** TEXT
- **Description:** The payment frequency of the actuarial entry.

### PayoutRateNumber

- **Field API Name:** `PayoutRateNumber__c`
- **Data Type:** DOUBLE
- **Description:** The payout rate of the actuarial entry.

### RemainderFactorNumber

- **Field API Name:** `RemainderFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The factor used to calculate the remainder of the actuarial entry.

### SourceName

- **Field API Name:** `SourceName__c`
- **Data Type:** TEXT
- **Description:** The source of the actuarial entry.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which the actuarial entry takes effect.

### TitleName

- **Field API Name:** `TitleName__c`
- **Data Type:** TEXT
- **Description:** The title of the actuarial entry.

### ValuationFactorName

- **Field API Name:** `ValuationFactorName__c`
- **Data Type:** TEXT
- **Description:** The name of the valuation factor for the actuarial entry.

### VersionText

- **Field API Name:** `VersionText__c`
- **Data Type:** TEXT
- **Description:** The version of the actuarial entry.

### YoungerAgeInYearsNumber

- **Field API Name:** `YoungerAgeInYearsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The younger age in years among two individuals.
