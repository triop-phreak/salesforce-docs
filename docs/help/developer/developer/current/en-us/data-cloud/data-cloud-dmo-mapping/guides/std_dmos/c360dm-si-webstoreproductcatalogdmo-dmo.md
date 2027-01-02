---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bdc2ad5ac930f3ec48a6376752bf4b274c812454c7bf0a1d064c3a7f17c35b8
title: Web Store Product Catalog DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-webstoreproductcatalogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-webstoreproductcatalogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09440757bc8f44911efd48b563fce4ef7d89652f4ddf5e8e1a418c0bb333865d
products:
  - Data 360
---
# Web Store Product Catalog DMO

## Object Properties

**Object API Name:** `ssot__WebStoreProductCatalog__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **WebstoreId** has a FOREIGNKEY relationship with the [Web Store DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-webstoredmo-dmo.md) `Id` field.
- **ProductCatalogId** has a FOREIGNKEY relationship with the [Product Catalog DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcatalogdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProductCatalogId](#kq_productcatalogid)
- [KQ_WebstoreId](#kq_webstoreid)
- [Name](#name)
- [ProductCatalogId](#productcatalogid)
- [WebstoreId](#webstoreid)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Webstore Catalog.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WebStoreProductCatalog record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductCatalogId

- **Field API Name:** `KQ_ProductCatalogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductCatalogId

### KQ_WebstoreId

- **Field API Name:** `KQ_WebstoreId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WebstoreId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the catalog. Maximum size is 255 characters.

### ProductCatalogId

- **Field API Name:** `ssot__ProductCatalogId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the catalog, containing products. Maximum size is 15 characters.

### WebstoreId

- **Field API Name:** `ssot__WebstoreId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the store that the catalog is associated with. This field is unique within your org. Maximum size is 15 characters.
