---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 358842441c609e5c25595af5113fb6310634b28f1bcd040a4f3a0d10147bc5a9
title: Ad Strategy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-adstrategydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-adstrategydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5a57d265a30a82f3a643c9489e9b5067cb9031693f244042652fcbaf422399d
products:
  - Data 360
---
# Ad Strategy DMO

## Object Properties

**Object API Name:** `ssot__AdStrategy__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdStrategyGroup](#adstrategygroup)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)

### AdStrategyGroup

- **Field API Name:** `ssot__AdStrategyGroup__c`
- **Data Type:** TEXT
- **Description:** The group of the Ad Strategy.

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
- **Description:** A unique identifier for a specific marketing or operational Ad Strategy.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The official name of the Ad Strategy.
