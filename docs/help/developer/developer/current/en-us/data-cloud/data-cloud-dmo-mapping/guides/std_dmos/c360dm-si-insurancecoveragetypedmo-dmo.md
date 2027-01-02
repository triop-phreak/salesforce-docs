---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 787f5c26da35b2a306423022c500dbec2f1377b954f079d37fc67ea5a85864b0
title: Insurance Coverage Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-insurancecoveragetypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-insurancecoveragetypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 131a32327fdf913774c541e296bd32681d13395f363f609ad94ab492b1aab463
products:
  - Data 360
---
# Insurance Coverage Type DMO

## Object Properties

**Object API Name:** `ssot__InsuranceCoverageType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CoverageBenefitPaymentFrequency](#coveragebenefitpaymentfrequency)
- [CoverageCategory](#coveragecategory)
- [CoverageCategoryGroup](#coveragecategorygroup)
- [CoverageCategoryGroupType](#coveragecategorygrouptype)
- [CoverageCategoryGroupTypeValue](#coveragecategorygrouptypevalue)
- [CoverageLimitRange](#coveragelimitrange)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeathBenefitOptionType](#deathbenefitoptiontype)
- [DeductibleAmount](#deductibleamount)
- [Description](#description)
- [DiscountAmount](#discountamount)
- [EffectiveDateTime](#effectivedatetime)
- [ExpirationDateTime](#expirationdatetime)
- [ExternalCategoryIdentifier](#externalcategoryidentifier)
- [ExternalCoverageIdentifier](#externalcoverageidentifier)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [IncomeOptionType](#incomeoptiontype)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LimitAmount](#limitamount)
- [LimitDate](#limitdate)
- [LimitPercent](#limitpercent)
- [Name](#name)
- [PremiumAmount](#premiumamount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CoverageBenefitPaymentFrequency

- **Field API Name:** `ssot__CoverageBenefitPaymentFrequency__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the coverage benefit payment frequency.

### CoverageCategory

- **Field API Name:** `ssot__CoverageCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the coverage category.

### CoverageCategoryGroup

- **Field API Name:** `ssot__CoverageCategoryGroup__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the coverage category group.

### CoverageCategoryGroupType

- **Field API Name:** `ssot__CoverageCategoryGroupType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the coverage category group type.

### CoverageCategoryGroupTypeValue

- **Field API Name:** `ssot__CoverageCategoryGroupTypeValue__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the coverage category group type value.

### CoverageLimitRange

- **Field API Name:** `ssot__CoverageLimitRange__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the coverage limit range.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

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
- **Description:** Alphanumeric string representing the death benefit option type.

### DeductibleAmount

- **Field API Name:** `ssot__DeductibleAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the deductible amount. Do not include currency symbols or commas.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### DiscountAmount

- **Field API Name:** `ssot__DiscountAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the discount amount. Do not include currency symbols or commas.

### EffectiveDateTime

- **Field API Name:** `ssot__EffectiveDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective date time.

### ExpirationDateTime

- **Field API Name:** `ssot__ExpirationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the expiration date time.

### ExternalCategoryIdentifier

- **Field API Name:** `ssot__ExternalCategoryIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external category identifier.

### ExternalCoverageIdentifier

- **Field API Name:** `ssot__ExternalCoverageIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external coverage identifier.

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

### IncomeOptionType

- **Field API Name:** `ssot__IncomeOptionType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the income option type.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LimitAmount

- **Field API Name:** `ssot__LimitAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the limit amount. Do not include currency symbols or commas.

### LimitDate

- **Field API Name:** `ssot__LimitDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the limit date in the YYYY-MM-DD format.

### LimitPercent

- **Field API Name:** `ssot__LimitPercent__c`
- **Data Type:** PERCENT
- **Description:** Plain number percentage value representing the limit percent.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### PremiumAmount

- **Field API Name:** `ssot__PremiumAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the premium amount. Do not include currency symbols or commas.
