---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9c569f570a7cf06c60ffd7844cd9ac099add2969a4b34d8eaaba114f5e1ef74
title: Retail Store Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-retailstoreproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-retailstoreproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aed289d8708cd5a47f81af9b72194d463a8adab4cb71de88b6357255142e4dc
products:
  - Data 360
---
# Retail Store Product DMO

## Object Properties

**Object API Name:** `ssot__RetailStoreProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultProductQuantity](#defaultproductquantity)
- [EndDate](#enddate)
- [Id](#id)
- [InStoreLocationId](#instorelocationid)
- [InternalOrganizationId](#internalorganizationid)
- [IsTopSellingProduct](#istopsellingproduct)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ProductId](#productid)
- [RetailStoreId](#retailstoreid)
- [StartDate](#startdate)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account to which retail store belongs to, sometime store presented by an account as well.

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

### DefaultProductQuantity

- **Field API Name:** `ssot__DefaultProductQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The default product pack size/quantity.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date on which product is disassociated with retail store.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RetailStoreProduct record. Maximum size is 15 characters.

### InStoreLocationId

- **Field API Name:** `ssot__InStoreLocationId__c`
- **Data Type:** TEXT
- **Description:** The In Store Location that  product is related to.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsTopSellingProduct

- **Field API Name:** `ssot__IsTopSellingProduct__c`
- **Data Type:** BOOLEAN
- **Description:** Represents for top-selling products.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the retail store product record.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The product being allocated/sold in Retail Store.

### RetailStoreId

- **Field API Name:** `ssot__RetailStoreId__c`
- **Data Type:** TEXT
- **Description:** The retail store that the product is related to.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date from which product is associated with retail store.
