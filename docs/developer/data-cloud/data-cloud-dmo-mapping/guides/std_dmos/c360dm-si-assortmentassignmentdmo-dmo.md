---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 601c5851fca009f00772636ab4c14c2a7af7bf6997df25689f96f83902f56398
title: Assortment Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assortmentassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assortmentassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c934cb7750b755d8670b1add7dccfbf56ce932a1aa8c5773fe82a8404ce823c2
products:
  - Data 360
---
# Assortment Assignment DMO

## Object Properties

**Object API Name:** `ssot__AssortmentAssignment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountId](#accountid)
- [AssortmentId](#assortmentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MobileStoreId](#mobilestoreid)
- [Name](#name)
- [RetailStoreGroupId](#retailstoregroupid)
- [RetailStoreId](#retailstoreid)
- [SalesStoreId](#salesstoreid)
- [StartDate](#startdate)
- [WebStoreId](#webstoreid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The associated retail account to which assortment was assigned.

### AssortmentId

- **Field API Name:** `ssot__AssortmentId__c`
- **Data Type:** TEXT
- **Description:** An array of products that are presented together.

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

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The effective end date of the assortment assignment record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AssortmentAssignment record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MobileStoreId

- **Field API Name:** `ssot__MobileStoreId__c`
- **Data Type:** TEXT
- **Description:** A retail establishment selling items to the public.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the assignment of an Assortment to a Sales Store. For example, carbonated beverages at Lucky Convience Mart.

### RetailStoreGroupId

- **Field API Name:** `ssot__RetailStoreGroupId__c`
- **Data Type:** TEXT
- **Description:** The associated retail store group to which assortment was assigned.

### RetailStoreId

- **Field API Name:** `ssot__RetailStoreId__c`
- **Data Type:** TEXT
- **Description:** A retail establishment selling items to the public.

### SalesStoreId

- **Field API Name:** `ssot__SalesStoreId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The effective start date of the assortment assignment record.

### WebStoreId

- **Field API Name:** `ssot__WebStoreId__c`
- **Data Type:** TEXT
- **Description:** A retail establishment selling items to the public.
