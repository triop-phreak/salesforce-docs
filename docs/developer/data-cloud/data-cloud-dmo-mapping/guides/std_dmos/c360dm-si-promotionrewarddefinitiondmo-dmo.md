---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2f017d4af21ea0037aee666b437e283a68ed7a344f7f6a212239885f279cbaa
title: Promotion Reward Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionrewarddefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionrewarddefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e89a0244f9682774742033d872f056bb77ee61b78b76fe8986b3171aaa732e16
products:
  - Data 360
---
# Promotion Reward Definition DMO

Specifies the eligible rewards (e.g., discounts, free items, Voucher, Coupon etc.) a customer receives upon successfully redeeming a Promotion.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PromotionRewardDefinition_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CouponDefinitionId** has a FOREIGNKEY relationship with the [Coupon Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coupondefinitiondmo-dmo.md) `Id` field.
- **GameDefinitionId** has a FOREIGNKEY relationship with the [Game Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-gamedefinitiondmo-dmo.md) `Id` field.
- **LoyaltyProgramBadgeId** has a FOREIGNKEY relationship with the [Loyalty Program Badge DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrambadgedmo-dmo.md) `Id` field.
- **LoyaltyProgramCurrencyId** has a FOREIGNKEY relationship with the [Loyalty Program Currency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramcurrencydmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **VoucherDefinitionId** has a FOREIGNKEY relationship with the [Voucher Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voucherdefinitiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CouponDefinitionId](#coupondefinitionid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GameDefinitionId](#gamedefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CouponDefinitionId](#kq_coupondefinitionid)
- [KQ_GameDefinitionId](#kq_gamedefinitionid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramBadgeId](#kq_loyaltyprogrambadgeid)
- [KQ_LoyaltyProgramCurrencyId](#kq_loyaltyprogramcurrencyid)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_VoucherDefinitionId](#kq_voucherdefinitionid)
- [LoyaltyProgramBadgeId](#loyaltyprogrambadgeid)
- [LoyaltyProgramCurrencyId](#loyaltyprogramcurrencyid)
- [PromotionId](#promotionid)
- [RewardDiscountLevelText](#rewarddiscountleveltext)
- [RewardDiscountType](#rewarddiscounttype)
- [RewardSubtype](#rewardsubtype)
- [RewardType](#rewardtype)
- [RewardValue](#rewardvalue)
- [RewardValueMultiplier](#rewardvaluemultiplier)
- [VoucherDefinitionId](#voucherdefinitionid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CouponDefinitionId

- **Field API Name:** `CouponDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GameDefinitionId

- **Field API Name:** `GameDefinitionId__c`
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

### KQ_CouponDefinitionId

- **Field API Name:** `KQ_CouponDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CouponDefinitionId

### KQ_GameDefinitionId

- **Field API Name:** `KQ_GameDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GameDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramBadgeId

- **Field API Name:** `KQ_LoyaltyProgramBadgeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramBadgeId

### KQ_LoyaltyProgramCurrencyId

- **Field API Name:** `KQ_LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramCurrencyId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_VoucherDefinitionId

- **Field API Name:** `KQ_VoucherDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VoucherDefinitionId

### LoyaltyProgramBadgeId

- **Field API Name:** `LoyaltyProgramBadgeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyProgramCurrencyId

- **Field API Name:** `LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PromotionId

- **Field API Name:** `PromotionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RewardDiscountLevelText

- **Field API Name:** `RewardDiscountLevelText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reward discount level text.

### RewardDiscountType

- **Field API Name:** `RewardDiscountType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reward discount type.

### RewardSubtype

- **Field API Name:** `RewardSubtype__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reward subtype.

### RewardType

- **Field API Name:** `RewardType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reward type.

### RewardValue

- **Field API Name:** `RewardValue__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the reward value. Do not include currency symbols or commas.

### RewardValueMultiplier

- **Field API Name:** `RewardValueMultiplier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reward value multiplier.

### VoucherDefinitionId

- **Field API Name:** `VoucherDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
