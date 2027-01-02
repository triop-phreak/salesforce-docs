---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ec1adce6a2feb11c500bcb005577b2a0b0cbd14b36a84ab6667e2bbd3162165
title: In Store Location DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-instorelocationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-instorelocationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd8da2245f59ec819d0b1d301c145b8055be9a5a108adbdcd267d4bafc26d545
products:
  - Data 360
---
# In Store Location DMO

## Object Properties

**Object API Name:** `ssot__InStoreLocation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountId](#accountid)
- [BusinessUnitId](#businessunitid)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LocationId](#locationid)
- [MobileStoreId](#mobilestoreid)
- [Name](#name)
- [PlanogramId](#planogramid)
- [RetailStoreId](#retailstoreid)
- [SalesStoreId](#salesstoreid)
- [Type](#type)
- [WebStoreId](#webstoreid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The parent store account associated with the In Store Location.

### BusinessUnitId

- **Field API Name:** `ssot__BusinessUnitId__c`
- **Data Type:** TEXT
- **Description:** The logical Internal Organization to which assessment task indicator definition record belongs.

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** The Category of similar in-store location types across a store group.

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
- **Description:** Description of the in-store location.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InStoreLocation record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The exact location along with it's GPS co-ordinate.

### MobileStoreId

- **Field API Name:** `ssot__MobileStoreId__c`
- **Data Type:** TEXT
- **Description:** A retail establishment selling items to the public.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the In-Store Location.

### PlanogramId

- **Field API Name:** `ssot__PlanogramId__c`
- **Data Type:** TEXT
- **Description:** The Planogram image associated with the in-store location.

### RetailStoreId

- **Field API Name:** `ssot__RetailStoreId__c`
- **Data Type:** TEXT
- **Description:** A retail establishment selling items to the public.

### SalesStoreId

- **Field API Name:** `ssot__SalesStoreId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of in-store location for given category.

### WebStoreId

- **Field API Name:** `ssot__WebStoreId__c`
- **Data Type:** TEXT
- **Description:** A retail establishment selling items to the public.
