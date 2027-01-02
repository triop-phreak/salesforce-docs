---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bec74f12e5b307ba1a8c5c550651698d346c70eda0fe8310b4e481b470fb3fb
title: Promotion Limit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionlimitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionlimitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b02d3bd80e2a95292cfa2856a32e7f057d879cf2510821fee6be604abbc4bad
products:
  - Data 360
---
# Promotion Limit DMO

## Object Properties

**Object API Name:** `ssot__PromotionLimit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **LoyaltyProgramCurrencyId** has a FOREIGNKEY relationship with the [Loyalty Program Currency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramcurrencydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentUsageNumber](#currentusagenumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramCurrencyId](#kq_loyaltyprogramcurrencyid)
- [KQ_PromotionId](#kq_promotionid)
- [LimitValueNumber](#limitvaluenumber)
- [LoyaltyProgramCurrency](#loyaltyprogramcurrency)
- [LoyaltyProgramCurrencyId](#loyaltyprogramcurrencyid)
- [PromotionId](#promotionid)
- [PromotionLimitCategory](#promotionlimitcategory)
- [PromotionLimitType](#promotionlimittype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentUsageNumber

- **Field API Name:** `ssot__CurrentUsageNumber__c`
- **Data Type:** DOUBLE
- **Description:** The current usage of the promotion limit.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PromotionLimit record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramCurrencyId

- **Field API Name:** `KQ_LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramCurrencyId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### LimitValueNumber

- **Field API Name:** `ssot__LimitValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value of the  promotion limit.

### LoyaltyProgramCurrency

- **Field API Name:** `ssot__LoyaltyProgramCurrency__c`
- **Data Type:** TEXT
- **Description:** Currency used within the loyalty program associated with the record.

### LoyaltyProgramCurrencyId

- **Field API Name:** `ssot__LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** If any LPC is associated with type.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The promotion that's associated with the promotion limit.

### PromotionLimitCategory

- **Field API Name:** `ssot__PromotionLimitCategory__c`
- **Data Type:** TEXT
- **Description:** The category of promotion limit.

### PromotionLimitType

- **Field API Name:** `ssot__PromotionLimitType__c`
- **Data Type:** TEXT
- **Description:** The type of promotion limit.
