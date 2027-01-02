---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8af413799401fa962ee2d9995723eee093ff1d7bd531360da2398112a35c7403
title: Promotion Reward Definition Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionrewarddefinitionproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionrewarddefinitionproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90367242ea8e2051517ebf81ebceb5999e1a464abcc4ef92262dc9468558a2d1
products:
  - Data 360
---
# Promotion Reward Definition Product DMO

Defines the specific products that qualify for a promotion's reward (e.g., $5 off X product when spending $50)

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PromotionRewardDefinitionProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductCategoryId** has a FOREIGNKEY relationship with the [Product Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.md) `Id` field.
- **PromotionRewardDefinitionId** has a FOREIGNKEY relationship with the [Promotion Reward Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionrewarddefinitiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductCategoryId](#kq_productcategoryid)
- [KQ_ProductId](#kq_productid)
- [KQ_PromotionRewardDefinitionId](#kq_promotionrewarddefinitionid)
- [ProductCategoryId](#productcategoryid)
- [ProductId](#productid)
- [PromotionRewardDefinitionId](#promotionrewarddefinitionid)
- [Type](#type)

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

### KQ_ProductCategoryId

- **Field API Name:** `KQ_ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductCategoryId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_PromotionRewardDefinitionId

- **Field API Name:** `KQ_PromotionRewardDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionRewardDefinitionId

### ProductCategoryId

- **Field API Name:** `ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PromotionRewardDefinitionId

- **Field API Name:** `PromotionRewardDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of this record.
