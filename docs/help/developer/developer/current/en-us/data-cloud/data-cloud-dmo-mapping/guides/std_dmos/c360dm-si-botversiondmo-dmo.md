---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e3c2f2c9564293641d41614cdb118d4bb5520f210940ee6f8e148e65cd8c2eb
title: Bot Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-botversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-botversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4730d856d40bcb88abd326adff03a7efa2a72f32d5d134296c84df2f95b193ab
products:
  - Data 360
---
# Bot Version DMO

Represents a version of a bot.

## Object Properties

**Object API Name:** `ssot__BotVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [BillingMode](#billingmode)
- [BotId](#botid)
- [BotVersionStatus](#botversionstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeveloperName](#developername)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [VersionNumber](#versionnumber)

### BillingMode

- **Field API Name:** `BillingMode__c`
- **Data Type:** TEXT
- **Description:** The billing mode of the bot version. Valid values are ActionBased, OutcomeBased.

### BotId

- **Field API Name:** `ssot__BotId__c`
- **Data Type:** TEXT
- **Description:** The associated parent record id of Bot object.

### BotVersionStatus

- **Field API Name:** `ssot__BotVersionStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the bot version. Valid values are Active, Inactive, Draft.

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

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** The unique API name of the bot version.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** The ID of the corresponding record from an external data source system.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BotVersion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number that uniquely identifies this version of the bot.
