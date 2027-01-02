---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e93f9443bf360bb9b70c6174b6c0bee238e335aaf0a610bf3739453ec2120c2c
title: Offer Sales Order Product Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-offersalesorderproductengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offersalesorderproductengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3737917673bfcd967daee1e4b62c4466bc63f614e3955b3280794153ccbf7511
products:
  - Data 360
---
# Offer Sales Order Product Engagement DMO

Represents the user interaction with an Offer when that offer is applied to a specific Product within a Sales Order. It records the user's action (e.g., selection, view, application) during the order process.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `OfferSalesOrderProductEngagement_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.
- **SalesOrderProdtEngagementId** has a FOREIGNKEY relationship with the [Sales Order Product Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductengagementdmo-dmo.md) `Id` field.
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
- [KQ_PromotionId](#kq_promotionid)
- [KQ_SalesOrderProdtEngagementId](#kq_salesorderprodtengagementid)
- [LoyaltyProgramCurrencyId](#loyaltyprogramcurrencyid)
- [OfferId](#offerid)
- [PromotionId](#promotionid)
- [RewardType](#rewardtype)
- [RewardValueNumber](#rewardvaluenumber)
- [SalesOrderProdtEngagementId](#salesorderprodtengagementid)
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

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_SalesOrderProdtEngagementId

- **Field API Name:** `KQ_SalesOrderProdtEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProdtEngagementId

### LoyaltyProgramCurrencyId

- **Field API Name:** `LoyaltyProgramCurrencyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OfferId

- **Field API Name:** `OfferId__c`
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

### SalesOrderProdtEngagementId

- **Field API Name:** `SalesOrderProdtEngagementId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### VoucherId

- **Field API Name:** `VoucherId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
