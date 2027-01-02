---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db42a21949d172ea2b0a7e55e641c4dc1176cfc8416b15bc88a8ebd3b5c7f450
title: Retail Store Group Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-retailstoregroupassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-retailstoregroupassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93d8b60bba4d5af0eb338c56c7fe9692bce8329d8ef5bcfea5c26999153f0284
products:
  - Data 360
---
# Retail Store Group Assignment DMO

## Object Properties

**Object API Name:** `ssot__RetailStoreGroupAssignment__dlm`  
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
- [RankNumber](#ranknumber)
- [RetailStoreGroupId](#retailstoregroupid)
- [RetailStoreId](#retailstoreid)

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
- **Description:** Required. A unique, system-generated identifier for this RetailStoreGroupAssignment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RankNumber

- **Field API Name:** `ssot__RankNumber__c`
- **Data Type:** DOUBLE
- **Description:** The order in which a store and store group assignment takes precedence over another assignment of the same store to another store group.

### RetailStoreGroupId

- **Field API Name:** `ssot__RetailStoreGroupId__c`
- **Data Type:** TEXT
- **Description:** The record of retail store group.

### RetailStoreId

- **Field API Name:** `ssot__RetailStoreId__c`
- **Data Type:** TEXT
- **Description:** The record of retail store assigned under retail store group.
