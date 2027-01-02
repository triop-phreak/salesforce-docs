---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f842b3835ae28edfff4536160ecf57169c25a1f60b109b0d57bf686aef47ef56
title: Product Related Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productrelatedproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productrelatedproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b2da79302daf2766d0fcf0f9f796463fd9e36718c93d0d94c46c265b0e19cc9
products:
  - Data 360
---
# Product Related Product DMO

## Object Properties

**Object API Name:** `ssot__ProductRelatedProduct__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChildProductId](#childproductid)
- [ChildRelationshipType](#childrelationshiptype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FromDate](#fromdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDefaultOption](#isdefaultoption)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ParentProductId](#parentproductid)
- [ProductRelationshipType](#productrelationshiptype)
- [ToDate](#todate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChildProductId

- **Field API Name:** `ssot__ChildProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to product 2 that's  related to product 1.

### ChildRelationshipType

- **Field API Name:** `ssot__ChildRelationshipType__c`
- **Data Type:** TEXT
- **Description:** Relationship type for the child product.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FromDate

- **Field API Name:** `ssot__FromDate__c`
- **Data Type:** DATEONLY
- **Description:** Active to date.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ProductRelatedProduct record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsDefaultOption

- **Field API Name:** `ssot__IsDefaultOption__c`
- **Data Type:** TEXT
- **Description:** Is this the default option for a product. For example, phone case PC1 is default for phone P2.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** An automatically number that identifies the ProductRelatedProduct.

### ParentProductId

- **Field API Name:** `ssot__ParentProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to product 1 that's  related to product 2.

### ProductRelationshipType

- **Field API Name:** `ssot__ProductRelationshipType__c`
- **Data Type:** TEXT
- **Description:** What is the relation between product 1 and 2. For example, consist of/component of.

### ToDate

- **Field API Name:** `ssot__ToDate__c`
- **Data Type:** DATEONLY
- **Description:** Active to date.
