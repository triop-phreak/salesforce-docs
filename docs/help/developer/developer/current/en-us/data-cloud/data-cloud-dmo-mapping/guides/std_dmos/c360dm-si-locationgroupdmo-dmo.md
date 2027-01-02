---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8076120ebce000ed90a9d4387925566ba6442463b4ce9cac1b062b6f358eae7
title: Location Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-locationgroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationgroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90e52b0fbf701b34804e0822f689c790733ea57bcf81a08a4ceb04cc2c6cfad8
products:
  - Data 360
---
# Location Group DMO

## Object Properties

**Object API Name:** `ssot__LocationGroup__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [isEnabled](#isenabled)
- [isUsedForInventory](#isusedforinventory)
- [KQ_Id](#kq_id)
- [Name](#name)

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
- **Description:** Required. A unique, system-generated identifier for this LocationGroup record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### isEnabled

- **Field API Name:** `ssot__isEnabled__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the location group is enabled (true) or not (false). If set to false, then inventory functions ignore this location group and its data isn’t synchronized with OCI. The default value is true.

### isUsedForInventory

- **Field API Name:** `ssot__isUsedForInventory__c`
- **Data Type:** TEXT
- **Description:** Indicates whether to synchronize inventory data for this location group with Omnichannel Inventory (true) or not (false). The default value is true.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the location group. Maximum size is 255 characters.
