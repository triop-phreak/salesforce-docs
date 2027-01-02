---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e42f8d22cc380c13685e1de3581645893356aa8888490c7b31017014c1e7035
title: Loyalty Program Partner Currency DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrampartnercurrencydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnercurrencydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69d76b9924baccdddc8be6f07bea67806656ceec6085b6e16dcba81573db94c8
products:
  - Data 360
---
# Loyalty Program Partner Currency DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramPartnerCurrency__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramPartnerId** has a FOREIGNKEY relationship with the [Loyalty Program Partner DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.md) `Id` field.


## Fields

- [AccrualConversionFactorNumber](#accrualconversionfactornumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramPartnerId](#kq_loyaltyprogrampartnerid)
- [LoyaltyProgramCurrency](#loyaltyprogramcurrency)
- [LoyaltyProgramPartnerId](#loyaltyprogrampartnerid)
- [Name](#name)
- [RedemptionConversionFactorNumber](#redemptionconversionfactornumber)

### AccrualConversionFactorNumber

- **Field API Name:** `ssot__AccrualConversionFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The factor by which points earned by a loyalty program member for an accrual-type transaction are converted to determine the number of points to be debited from the associated loyalty program partner's points balance or balance amount.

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
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramPartnerCurrency record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramPartnerId

- **Field API Name:** `KQ_LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramPartnerId

### LoyaltyProgramCurrency

- **Field API Name:** `ssot__LoyaltyProgramCurrency__c`
- **Data Type:** TEXT
- **Description:** The loyalty program currency associated with the loyalty program partner currency record.

### LoyaltyProgramPartnerId

- **Field API Name:** `ssot__LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program partner associated with the loyalty program partner currency record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the loyalty program partner currency.

### RedemptionConversionFactorNumber

- **Field API Name:** `ssot__RedemptionConversionFactorNumber__c`
- **Data Type:** DOUBLE
- **Description:** The factor by which points redeemed by a loyalty program member for a redemption-type transaction are converted to determine the number of points or amount to be credited to the associated loyalty program partner's points balance or balance amount.
