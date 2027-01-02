---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f2d6aca02a72908ad6010aaf54476419c4fbb5c6294822365f59b5f472d1498
title: Offer Product Category DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-offerproductcategorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerproductcategorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27886338df8a36359556c07fdd82a9b5e3b0dbb2fdd7c11800925001cc36cb8e
products:
  - Data 360
---
# Offer Product Category DMO

## Object Properties

**Object API Name:** `ssot__OfferProductCategory__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductCategoryId** has a FOREIGNKEY relationship with the [Product Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.md) `Id` field.
- **OfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_OfferId](#kq_offerid)
- [KQ_ProductCategoryId](#kq_productcategoryid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OfferId](#offerid)
- [ProductCategoryId](#productcategoryid)
- [SystemModstamp](#systemmodstamp)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** The source system name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OfferProductCategory record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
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

### KQ_ProductCategoryId

- **Field API Name:** `KQ_ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductCategoryId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the offer product category record.

### OfferId

- **Field API Name:** `ssot__OfferId__c`
- **Data Type:** TEXT
- **Description:** The ID of the offer associated with product. category.

### ProductCategoryId

- **Field API Name:** `ssot__ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** The ID of the product associated with the offer.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified by a user or by an automated process.
