---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 366a602d37caf1af5de6d6aac5301c65a7f173caaa206ae245aa10fe9e9e0abc
title: Service Proc Prodt Catg Prodt Extract DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-serviceprocprodtcatgprodtextractdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceprocprodtcatgprodtextractdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcbec121fbfcf3e97c5365248221f473c70bea02b7e052d047195efb79bc734e
products:
  - Data 360
---
# Service Proc Prodt Catg Prodt Extract DMO

## Object Properties

**Object API Name:** `ssot__ServiceProcProdtCatgProdtExtract__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [ProductCatalogId](#productcatalogid)
- [ProductCategoryId](#productcategoryid)
- [ProductCategoryName](#productcategoryname)
- [ProductCategoryProductId](#productcategoryproductid)
- [ServiceCatalogItemId](#servicecatalogitemid)
- [ServiceProcessDescription](#serviceprocessdescription)
- [ServiceProcessName](#serviceprocessname)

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
- **Description:** Required. A unique, system-generated identifier for this ServiceProcProdtCatgProdtExtract record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ProductCatalogId

- **Field API Name:** `ssot__ProductCatalogId__c`
- **Data Type:** TEXT
- **Description:** A catalog used for a certain business process. For example, inventory, merchandising.

### ProductCategoryId

- **Field API Name:** `ssot__ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** A catalog consist of many categories. For example, shoes, tshirts.

### ProductCategoryName

- **Field API Name:** `ssot__ProductCategoryName__c`
- **Data Type:** TEXT
- **Description:** The name of the product category for the service proc prodt catg prodt extract. Maximum size is 255 characters.

### ProductCategoryProductId

- **Field API Name:** `ssot__ProductCategoryProductId__c`
- **Data Type:** TEXT
- **Description:** Assignment of product to categories. For example, the Nikedas shoe assigned to shoe and running categories Internal Description Example.

### ServiceCatalogItemId

- **Field API Name:** `ssot__ServiceCatalogItemId__c`
- **Data Type:** TEXT
- **Description:** represents applicable service processes for a one time or subscription products. A service process is an end to end operational process that captures right information and defines automation and orchestration needed for fulfilling the request.

### ServiceProcessDescription

- **Field API Name:** `ssot__ServiceProcessDescription__c`
- **Data Type:** TEXT
- **Description:** A longer description of Service Process. For example Laptop Refresh is available every two years with manager approval.

### ServiceProcessName

- **Field API Name:** `ssot__ServiceProcessName__c`
- **Data Type:** TEXT
- **Description:** A standard process in the service catalog such as Laptop Refresh.
