---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 828bb50938e89233bf7a51337a053953e332e6f26cbf3136476c254b5dc41a39
title: Offer Product Order Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-offerproductorderengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerproductorderengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5b7112ba7e2af59be8171dcac5d8c033e10e501a31d143b8c79728c3904f60b
products:
  - Data 360
---
# Offer Product Order Engagement DMO

Represents the user interaction with an Offer when that offer is applied to a specific Product or overall Sales order. It records the user's action (e.g., selection, view, application) during the order process.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `OfferProductOrderEngagement_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.
- **ProductOrderEngagementId** has a FOREIGNKEY relationship with the [Product Order Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productorderengagementdmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementTypeId](#engagementtypeid)
- [GameRewardId](#gamerewardid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OfferId](#kq_offerid)
- [KQ_ProductOrderEngagementId](#kq_productorderengagementid)
- [KQ_PromotionId](#kq_promotionid)
- [LoyaltyProgramCurrencyId](#loyaltyprogramcurrencyid)
- [OfferId](#offerid)
- [ProductOrderEngagementId](#productorderengagementid)
- [PromotionId](#promotionid)
- [RewardType](#rewardtype)
- [RewardValueNumber](#rewardvaluenumber)
- [VoucherId](#voucherid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementTypeId

- **Field API Name:** `EngagementTypeId__c`
- **Data Type:** TEXT
- **Description:** Engagement Type for filter website connector events

### GameRewardId

- **Field API Name:** `GameRewardId__c`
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

### KQ_OfferId

- **Field API Name:** `KQ_OfferId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OfferId

### KQ_ProductOrderEngagementId

- **Field API Name:** `KQ_ProductOrderEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductOrderEngagementId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### LoyaltyProgramCurrencyId

- **Field API Name:** `LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OfferId

- **Field API Name:** `OfferId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductOrderEngagementId

- **Field API Name:** `ProductOrderEngagementId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PromotionId

- **Field API Name:** `PromotionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RewardType

- **Field API Name:** `RewardType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reward type.

### RewardValueNumber

- **Field API Name:** `RewardValueNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the reward value number. Do not include currency symbols or commas.

### VoucherId

- **Field API Name:** `VoucherId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
