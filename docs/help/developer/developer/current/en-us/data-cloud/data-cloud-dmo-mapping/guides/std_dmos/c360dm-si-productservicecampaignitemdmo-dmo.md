---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 871e2b8398a0da56dbda663999bb4de30f283e5beef3a92224a4762ad9aecfc8
title: Product Service Campaign Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productservicecampaignitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productservicecampaignitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ea52cf877adb0975a954ad18b4c1600a1c14f6d54afc91ffe088f89a7bb639d
products:
  - Data 360
---
# Product Service Campaign Item DMO

## Object Properties

**Object API Name:** `ssot__ProductServiceCampaignItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ProductServiceCampaignId** has a FOREIGNKEY relationship with the [Product Service Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productservicecampaigndmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [KQ_ProductServiceCampaignId](#kq_productservicecampaignid)
- [Name](#name)
- [ProductId](#productid)
- [ProductServiceCampaignId](#productservicecampaignid)
- [ProductServiceCampaignItemStatus](#productservicecampaignitemstatus)
- [ProductServiceCmpnItemStatusCategory](#productservicecmpnitemstatuscategory)

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The asset associated with the product service campaign. Must be present ifProduct2Idis not present.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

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
- **Description:** Required. A unique, system-generated identifier for this ProductServiceCampaignItem record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ProductServiceCampaignId

- **Field API Name:** `KQ_ProductServiceCampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductServiceCampaignId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Product Service Campaign Item.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related Product.

### ProductServiceCampaignId

- **Field API Name:** `ssot__ProductServiceCampaignId__c`
- **Data Type:** TEXT
- **Description:** Required. The item’s parent product service campaign record.

### ProductServiceCampaignItemStatus

- **Field API Name:** `ssot__ProductServiceCampaignItemStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the product service campaign item: For example,New, In Progress, On Hold, Completed, Cannot Complete, Closed,  Canceled.

### ProductServiceCmpnItemStatusCategory

- **Field API Name:** `ssot__ProductServiceCmpnItemStatusCategory__c`
- **Data Type:** TEXT
- **Description:** The status category of the product service campaign item:For example,New, In Progress, On Hold, Completed, Cannot Complete, Closed,  Canceled.
