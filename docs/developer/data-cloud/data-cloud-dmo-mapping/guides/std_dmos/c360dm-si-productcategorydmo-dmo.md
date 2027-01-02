---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9a8d6c4b73580b456ee92e3bab09dd985bfbd085405d3e85e8cd8d118207c80
title: Product Category DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productcategorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 030c68106fa911ac9ae5456997e13b99a39b539bea1c47a43172d7b7fcc83eee
products:
  - Data 360
---
# Product Category DMO

## Object Properties

**Object API Name:** `ssot__ProductCategory__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductCatalogId** has a FOREIGNKEY relationship with the [Product Catalog DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcatalogdmo-dmo.md) `Id` field.
- **ParentCategoryId** has a FOREIGNKEY relationship with the [Product Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productcategorydmo-dmo.md) `Id` field.


## Fields

- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsNavigational](#isnavigational)
- [KQ_Id](#kq_id)
- [KQ_ParentCategoryId](#kq_parentcategoryid)
- [KQ_ProductCatalogId](#kq_productcatalogid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [ParentCategory](#parentcategory)
- [ParentCategoryId](#parentcategoryid)
- [ProductCatalogId](#productcatalogid)
- [ProductCategoryAttributeSets](#productcategoryattributesets)
- [ProductCategoryTranslations](#productcategorytranslations)

### ActiveFromDate

- **Field API Name:** `ssot__ActiveFromDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active from date.

### ActiveToDate

- **Field API Name:** `ssot__ActiveToDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the active to date.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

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
- **Description:** The description of the category.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProductCategory record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsNavigational

- **Field API Name:** `ssot__IsNavigational__c`
- **Data Type:** TEXT
- **Description:** The default value isfalse.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentCategoryId

- **Field API Name:** `KQ_ParentCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentCategoryId

### KQ_ProductCatalogId

- **Field API Name:** `KQ_ProductCatalogId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductCatalogId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the category.

### ParentCategory

- **Field API Name:** `ssot__ParentCategory__c`
- **Data Type:** TEXT
- **Description:** The ID of the product’s parent category.

### ParentCategoryId

- **Field API Name:** `ssot__ParentCategoryId__c`
- **Data Type:** TEXT
- **Description:** The ID of the product’s parent category.

### ProductCatalogId

- **Field API Name:** `ssot__ProductCatalogId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the catalog. Maximum size is 36 characters.

### ProductCategoryAttributeSets

- **Field API Name:** `ssot__ProductCategoryAttributeSets__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product category attribute sets.

### ProductCategoryTranslations

- **Field API Name:** `ssot__ProductCategoryTranslations__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product category translations.
