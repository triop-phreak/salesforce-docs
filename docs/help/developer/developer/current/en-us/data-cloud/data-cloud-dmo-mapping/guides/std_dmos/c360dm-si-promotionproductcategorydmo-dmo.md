---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 560a6487e0447525ee57bdc297be8cfbd56290809d88b448ec6560b208fbe87f
title: Promotion Product Category DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionproductcategorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionproductcategorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df14540fe350283b5658f2595170ddc90a444e34e770fc7de9cc5c658c32ff4f
products:
  - Data 360
---
# Promotion Product Category DMO

## Object Properties

**Object API Name:** `ssot__PromotionProductCategory__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDiscontinued](#isdiscontinued)
- [IsExcluded](#isexcluded)
- [IsQualified](#isqualified)
- [KQ_Id](#kq_id)
- [ProductCategory](#productcategory)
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

### IsDiscontinued

- **Field API Name:** `ssot__IsDiscontinued__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is discontinued.

### IsExcluded

- **Field API Name:** `ssot__IsExcluded__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is excluded.

### IsQualified

- **Field API Name:** `ssot__IsQualified__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is qualified.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ProductCategory

- **Field API Name:** `ssot__ProductCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product category.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
