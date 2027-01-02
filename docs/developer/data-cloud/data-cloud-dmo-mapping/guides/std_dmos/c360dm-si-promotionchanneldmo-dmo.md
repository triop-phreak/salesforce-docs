---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07b3220f99ce3faad67e51a4edb8e44a706715ee9fbb1497f34bfa58e27bdbe4
title: Promotion Channel DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionchanneldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionchanneldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 953f6a1315c59c6e5486edfd6c01f091c96a4fa4431a51da79f2f77f90c5fd7c
products:
  - Data 360
---
# Promotion Channel DMO

## Object Properties

**Object API Name:** `ssot__PromotionChannel__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **InStoreLocationId** has a FOREIGNKEY relationship with the [In Store Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-instorelocationdmo-dmo.md) `Id` field.
- **EngagementChannelId** has a FOREIGNKEY relationship with the [Engagement Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneldmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [EngagementChannelId](#engagementchannelid)
- [Id](#id)
- [InStoreLocationId](#instorelocationid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementChannelId](#kq_engagementchannelid)
- [KQ_Id](#kq_id)
- [KQ_InStoreLocationId](#kq_instorelocationid)
- [KQ_PromotionId](#kq_promotionid)
- [MobileStoreId](#mobilestoreid)
- [PromotionId](#promotionid)
- [RetailLocationGroupId](#retaillocationgroupid)
- [RetailStoreId](#retailstoreid)
- [SalesStoreId](#salesstoreid)
- [StartDate](#startdate)
- [WebStoreId](#webstoreid)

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

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date till which the channel is eligible for the promotion.

### EngagementChannelId

- **Field API Name:** `ssot__EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** An actor or business that serves as a provider for an Engagement Channel Type. For example AT&T, Telia and T-Mobile are Engagement Channels for the telephone call Engagement Channel Type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PromotionChannel record. Maximum size is 36 characters.

### InStoreLocationId

- **Field API Name:** `ssot__InStoreLocationId__c`
- **Data Type:** TEXT
- **Description:** An in-store display for one or more products that may use more than one promotional channel.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementChannelId

- **Field API Name:** `KQ_EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InStoreLocationId

- **Field API Name:** `KQ_InStoreLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InStoreLocationId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### MobileStoreId

- **Field API Name:** `ssot__MobileStoreId__c`
- **Data Type:** TEXT
- **Description:** A retail establishment selling items to the public.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** Any type of marketing communication used to inform or persuade target audiences of the relative merits of a product, service, brand or issue.

### RetailLocationGroupId

- **Field API Name:** `ssot__RetailLocationGroupId__c`
- **Data Type:** TEXT
- **Description:** A set of retail stores, often in a common geographical region.

### RetailStoreId

- **Field API Name:** `ssot__RetailStoreId__c`
- **Data Type:** TEXT
- **Description:** A retail establishment selling items to the public.

### SalesStoreId

- **Field API Name:** `ssot__SalesStoreId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which the channel is eligible for the promotion.

### WebStoreId

- **Field API Name:** `ssot__WebStoreId__c`
- **Data Type:** TEXT
- **Description:** A retail establishment selling items to the public.
