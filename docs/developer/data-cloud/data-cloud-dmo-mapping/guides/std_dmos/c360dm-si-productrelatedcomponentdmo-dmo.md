---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9badb1631a9001f5439def47b2a567f00f5a56f9f39c44ca3e4246f631193db
title: Product Related Component DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-productrelatedcomponentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productrelatedcomponentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 239a7d5aa7429999560f43c060bb4fcc11964fd75c723440454b7b5d4f2b8d76
products:
  - Data 360
---
# Product Related Component DMO

## Object Properties

**Object API Name:** `ssot__ProductRelatedComponent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChildProductId](#childproductid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [ParentProductCode](#parentproductcode)
- [ParentProductId](#parentproductid)
- [ProductRelationshipType](#productrelationshiptype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChildProductId

- **Field API Name:** `ssot__ChildProductId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the associated product.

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
- **Description:** Required. A unique, system-generated identifier for this ProductRelatedComponent record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ParentProductCode

- **Field API Name:** `ssot__ParentProductCode__c`
- **Data Type:** TEXT
- **Description:** The header code of the parent product in bundled product.

### ParentProductId

- **Field API Name:** `ssot__ParentProductId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the main product around which the bundle or set is built.

### ProductRelationshipType

- **Field API Name:** `ssot__ProductRelationshipType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product relationship type.
