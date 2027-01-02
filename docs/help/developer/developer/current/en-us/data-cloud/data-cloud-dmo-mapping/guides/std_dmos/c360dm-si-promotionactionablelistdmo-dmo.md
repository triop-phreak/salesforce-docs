---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a01ccea9f8bb7ed217624e7c20d16216a05dabb60b9a13e03a7539c45be57519
title: Promotion Actionable List DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionactionablelistdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionactionablelistdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30f4f9fe9905d07f14baa2811d5de73c5bab10e9891e5411efd388faab3b93b6
products:
  - Data 360
---
# Promotion Actionable List DMO

## Object Properties

**Object API Name:** `ssot__PromotionActionableList__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **ActionableListId** has a FOREIGNKEY relationship with the [Actionable List DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-actionablelistdmo-dmo.md) `Id` field.


## Fields

- [ActionableListId](#actionablelistid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ActionableListId](#kq_actionablelistid)
- [KQ_Id](#kq_id)
- [KQ_PromotionId](#kq_promotionid)
- [Name](#name)
- [PromotionId](#promotionid)

### ActionableListId

- **Field API Name:** `ssot__ActionableListId__c`
- **Data Type:** TEXT
- **Description:** The actionable list associated with the promotion actionable list.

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
- **Description:** Required. A unique, system-generated identifier for this PromotionActionableList record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ActionableListId

- **Field API Name:** `KQ_ActionableListId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ActionableListId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the promotion actionable list. The name is automatically populated with the name of the associated actionable list.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The promotion associated with the promotion actionable list.
