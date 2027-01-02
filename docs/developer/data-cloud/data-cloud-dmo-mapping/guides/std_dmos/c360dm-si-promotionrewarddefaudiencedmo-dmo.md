---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53bf1afe73b3fe6384bc560caa5c9821c04a4ef789cba7596e14e5b9ba88c3ab
title: Promotion Reward Def Audience DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionrewarddefaudiencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionrewarddefaudiencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdb6a6ac62eb46c2f14b50d8d456c85dd810c17835b65d3296cae64a0e8b317a
products:
  - Data 360
---
# Promotion Reward Def Audience DMO

Defines the customer segments (e.g., loyalty members, first-time buyers) eligible to receive a specific promotion reward.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PromotionRewardDefAudience_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyTierGroupId** has a FOREIGNKEY relationship with the [Loyalty Tier Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytiergroupdmo-dmo.md) `Id` field.
- **LoyaltyTierId** has a FOREIGNKEY relationship with the [Loyalty Tier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytierdmo-dmo.md) `Id` field.
- **PromotionRewardDefinitionId** has a FOREIGNKEY relationship with the [Promotion Reward Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionrewarddefinitiondmo-dmo.md) `Id` field.


## Fields

- [AudienceType](#audiencetype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyTierGroupId](#kq_loyaltytiergroupid)
- [KQ_LoyaltyTierId](#kq_loyaltytierid)
- [KQ_PromotionRewardDefinitionId](#kq_promotionrewarddefinitionid)
- [LoyaltyTierGroupId](#loyaltytiergroupid)
- [LoyaltyTierId](#loyaltytierid)
- [PromotionRewardDefinitionId](#promotionrewarddefinitionid)

### AudienceType

- **Field API Name:** `AudienceType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the audience type.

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

### KQ_LoyaltyTierGroupId

- **Field API Name:** `KQ_LoyaltyTierGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyTierGroupId

### KQ_LoyaltyTierId

- **Field API Name:** `KQ_LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyTierId

### KQ_PromotionRewardDefinitionId

- **Field API Name:** `KQ_PromotionRewardDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionRewardDefinitionId

### LoyaltyTierGroupId

- **Field API Name:** `LoyaltyTierGroupId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LoyaltyTierId

- **Field API Name:** `LoyaltyTierId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PromotionRewardDefinitionId

- **Field API Name:** `PromotionRewardDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
