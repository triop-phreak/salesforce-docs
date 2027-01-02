---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aae2947a0e5fa1aee22bc35e8b390e103bcb1fd826b3deb98b30a75ecc0362f7
title: Loyalty Pgm Engmt Attribute Promotion DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogramengmtattributepromotiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramengmtattributepromotiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57d61a166c31b22d61567e4f7f19a6d75a24bb1cfbb175aa805c9ec042264c5b
products:
  - Data 360
---
# Loyalty Pgm Engmt Attribute Promotion DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramEngmtAttributePromotion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

**note:** In a non-default data space, this DMO's API name is `<prefix>_LoyaltyPgmEngmtAttributePromotion__dlm`, where `<prefix>` is the data space prefix. The name is shortened so that it stays within the 40-character limit after the prefix is added.

## Relationships

- **LoyaltyProgramEngagementAttributeId** has a FOREIGNKEY relationship with the [Loyalty Program Engagement Attribute DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramengagementattributedmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramEngagementAttributeId](#kq_loyaltyprogramengagementattributeid)
- [KQ_PromotionId](#kq_promotionid)
- [LoyaltyProgramEngagementAttributeId](#loyaltyprogramengagementattributeid)
- [Name](#name)
- [PromotionId](#promotionid)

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
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramEngagementAttributeId

- **Field API Name:** `KQ_LoyaltyProgramEngagementAttributeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramEngagementAttributeId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### LoyaltyProgramEngagementAttributeId

- **Field API Name:** `ssot__LoyaltyProgramEngagementAttributeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
