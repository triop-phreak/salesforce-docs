---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5000a979987632e6f17e0d8a2b0935621f0d9b38bcf4b68b5b34b2edd3a8a50b
title: Loyalty Program Currency Tier DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogramcurrencytierdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramcurrencytierdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 782114d935e284fe1d8c69512c863f64929e71cff9773c84863a135d4f93ba81
products:
  - Data 360
---
# Loyalty Program Currency Tier DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramCurrencyTier__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyTierId** has a FOREIGNKEY relationship with the [Loyalty Tier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierdmo-dmo.md) `Id` field.
- **LoyaltyProgramCurrencyId** has a FOREIGNKEY relationship with the [Loyalty Program Currency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramcurrencydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramCurrencyId](#kq_loyaltyprogramcurrencyid)
- [KQ_LoyaltyTierId](#kq_loyaltytierid)
- [LoyaltyProgramCurrency](#loyaltyprogramcurrency)
- [LoyaltyProgramCurrencyId](#loyaltyprogramcurrencyid)
- [LoyaltyTier](#loyaltytier)
- [LoyaltyTierId](#loyaltytierid)
- [NegativePointsBalanceLimitNumber](#negativepointsbalancelimitnumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramCurrencyTier record. Maximum size is 15 characters.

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

### KQ_LoyaltyTierId

- **Field API Name:** `KQ_LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyTierId

### LoyaltyProgramCurrency

- **Field API Name:** `ssot__LoyaltyProgramCurrency__c`
- **Data Type:** TEXT
- **Description:** Currency used within the loyalty program associated with the record.

### LoyaltyProgramCurrencyId

- **Field API Name:** `ssot__LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program currency associated with the loyalty tier.

### LoyaltyTier

- **Field API Name:** `ssot__LoyaltyTier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the loyalty tier.

### LoyaltyTierId

- **Field API Name:** `ssot__LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** The loyalty tier associated with the loyalty program currency.

### NegativePointsBalanceLimitNumber

- **Field API Name:** `ssot__NegativePointsBalanceLimitNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum negative point balance that a loyalty tier member can maintain for the associated loyalty program currency.
