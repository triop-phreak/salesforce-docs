---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 716e9f3ba9ddd94f07168c1df620149d825d94391e4e4f584415c91ef31b3278
title: Buying Committee Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-buyingcommitteeproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteeproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4e3fa71342ae29f412e383507ed769b071423330c25f0dcbb95f04f0aeace51
products:
  - Data 360
---
# Buying Committee Product DMO

Junction entity associating a product of interest with a buying committee.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BuyingCommitteeProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **BuyingCommitteeId** has a FOREIGNKEY relationship with the [Buying Committee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-buyingcommitteedmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [BuyingCommitteeId](#buyingcommitteeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPrimary](#isprimary)
- [KQ_BuyingCommitteeId](#kq_buyingcommitteeid)
- [KQ_Id](#kq_id)
- [KQ_ProductId](#kq_productid)
- [ProductCategory](#productcategory)
- [ProductId](#productid)

### BuyingCommitteeId

- **Field API Name:** `BuyingCommitteeId__c`
- **Data Type:** TEXT
- **Description:** Identifies the buying committee associated with this product.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPrimary

- **Field API Name:** `IsPrimary__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this is the primary product of interest for the buying committee.

### KQ_BuyingCommitteeId

- **Field API Name:** `KQ_BuyingCommitteeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BuyingCommitteeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### ProductCategory

- **Field API Name:** `ProductCategory__c`
- **Data Type:** TEXT
- **Description:** Category of the product of interest. Example values include Marketing Cloud, Sales Cloud, Service Cloud.

### ProductId

- **Field API Name:** `ProductId__c`
- **Data Type:** TEXT
- **Description:** Identifies the product of interest associated with the buying committee.
