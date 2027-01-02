---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 577d2eb800168fc604e865a599748e4497c863e5fa8dc2f053840e1f27d3eae4
title: Insurance Policy Coverage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-insurancepolicycoveragedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancepolicycoveragedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af5afa5d8e177c24368c34576c42c79dc40a5ae04eba3095f66236111f0aec4d
products:
  - Data 360
---
# Insurance Policy Coverage DMO

## Object Properties

**Object API Name:** `ssot__InsurancePolicyCoverage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CodeText](#codetext)
- [CoverageCategory](#coveragecategory)
- [CoverageCategoryGroup](#coveragecategorygroup)
- [CoverageLimitRange](#coveragelimitrange)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeathBenefitOptionType](#deathbenefitoptiontype)
- [DeductibleAmount](#deductibleamount)
- [Description](#description)
- [DiscountAmount](#discountamount)
- [EffectiveDateTime](#effectivedatetime)
- [ExpirationDateTime](#expirationdatetime)
- [Id](#id)
- [IncomeOptionType](#incomeoptiontype)
- [InsurancePolicyAssetId](#insurancepolicyassetid)
- [InsurancePolicyId](#insurancepolicyid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LimitAmount](#limitamount)
- [LimitDateTime](#limitdatetime)
- [LimitPercentage](#limitpercentage)
- [Name](#name)
- [PremiumAmount](#premiumamount)
- [ProductId](#productid)
- [StandardFeeAmount](#standardfeeamount)
- [StandardPremiumAmount](#standardpremiumamount)
- [StandardTaxAmount](#standardtaxamount)
- [TermFeeAmount](#termfeeamount)
- [TermPremiumAmount](#termpremiumamount)
- [TermTaxAmount](#termtaxamount)
- [TotalStandardAmount](#totalstandardamount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CodeText

- **Field API Name:** `ssot__CodeText__c`
- **Data Type:** TEXT
- **Description:** Unique short identifier of the insurance policy coverage.

### CoverageCategory

- **Field API Name:** `ssot__CoverageCategory__c`
- **Data Type:** TEXT
- **Description:** The coverage category. For example, benefit, clause, deductible, rider.

### CoverageCategoryGroup

- **Field API Name:** `ssot__CoverageCategoryGroup__c`
- **Data Type:** TEXT
- **Description:** The coverage category group. For example, for a liability coverage record, benefit is the category and liability is the category group.

### CoverageLimitRange

- **Field API Name:** `ssot__CoverageLimitRange__c`
- **Data Type:** TEXT
- **Description:** The range of the coverage limit. For example, bodily injury coverage with limits as USD 100, 000 per person and USD 300, 000 per accident.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeathBenefitOptionType

- **Field API Name:** `ssot__DeathBenefitOptionType__c`
- **Data Type:** TEXT
- **Description:** The method for the payment of death benefit. For example, lumpsump, annuity, installements.

### DeductibleAmount

- **Field API Name:** `ssot__DeductibleAmount__c`
- **Data Type:** DOUBLE
- **Description:** The deductible amount that the customer must pay.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Insurance Policy Coverage.

### DiscountAmount

- **Field API Name:** `ssot__DiscountAmount__c`
- **Data Type:** DOUBLE
- **Description:** The discount that was given on the coverage or the benefit.

### EffectiveDateTime

- **Field API Name:** `ssot__EffectiveDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date from which the coverage is in effect.

### ExpirationDateTime

- **Field API Name:** `ssot__ExpirationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date on which the coverage expires.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InsurancePolicyCoverage record. Maximum size is 15 characters.

### IncomeOptionType

- **Field API Name:** `ssot__IncomeOptionType__c`
- **Data Type:** TEXT
- **Description:** The type of the income option given to the policy participant. For example, periodic payment, annuity.

### InsurancePolicyAssetId

- **Field API Name:** `ssot__InsurancePolicyAssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Insurance Policy Asset.

### InsurancePolicyId

- **Field API Name:** `ssot__InsurancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent insurance policy.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LimitAmount

- **Field API Name:** `ssot__LimitAmount__c`
- **Data Type:** DOUBLE
- **Description:** The limit of the fixed coverage amount. For example, uninsured motorist coverage of USD 1000.

### LimitDateTime

- **Field API Name:** `ssot__LimitDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date from which the coverage limit is in effect. For example, an annuity benefit is valid only after the insured is 60 years old.

### LimitPercentage

- **Field API Name:** `ssot__LimitPercentage__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the actuals covered by this coverage.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Insurance Policy Coverage.

### PremiumAmount

- **Field API Name:** `ssot__PremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The premium paid by the customer for this coverage.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related product.

### StandardFeeAmount

- **Field API Name:** `ssot__StandardFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected fee for the policy over the policy period.

### StandardPremiumAmount

- **Field API Name:** `ssot__StandardPremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected premium for the policy over the policy period.

### StandardTaxAmount

- **Field API Name:** `ssot__StandardTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected tax on the policy over the policy period.

### TermFeeAmount

- **Field API Name:** `ssot__TermFeeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected fee for the policy over the policy period, prorated based on the policy's effective dates.

### TermPremiumAmount

- **Field API Name:** `ssot__TermPremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected premium for the policy over the policy period, prorated based on the policy's effective dates.

### TermTaxAmount

- **Field API Name:** `ssot__TermTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The expected tax on the policy over the policy period, prorated based on the policy's effective dates.

### TotalStandardAmount

- **Field API Name:** `ssot__TotalStandardAmount__c`
- **Data Type:** DOUBLE
- **Description:** The sum of the expected premium, fee, and tax for the policy over the policy period. This is a calculated field.
