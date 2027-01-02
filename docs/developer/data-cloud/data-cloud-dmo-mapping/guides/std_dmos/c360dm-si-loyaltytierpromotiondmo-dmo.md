---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f6bcab2a7fa08a92283fce4628916764100a5c2a0d15f22352612591d5d0500
title: Loyalty Tier Promotion DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltytierpromotiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierpromotiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a786c76beaa10d474a3fe2b8241b6ecc5e000723534d4f141f87da7b4f3a0cd
products:
  - Data 360
---
# Loyalty Tier Promotion DMO

Represents a junction between a member tier and a loyalty promotion.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `LoyaltyTierPromotion_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyTierId** has a FOREIGNKEY relationship with the [Loyalty Tier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierdmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyTierId](#kq_loyaltytierid)
- [KQ_PromotionId](#kq_promotionid)
- [LoyaltyTierId](#loyaltytierid)
- [PromotionId](#promotionid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyTierId

- **Field API Name:** `KQ_LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyTierId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### LoyaltyTierId

- **Field API Name:** `LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PromotionId

- **Field API Name:** `PromotionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
