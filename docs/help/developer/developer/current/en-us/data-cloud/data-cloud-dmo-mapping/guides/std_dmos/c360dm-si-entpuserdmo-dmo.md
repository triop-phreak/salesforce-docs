---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1ef5b6aa9cc4ebff72a76770e98222478d53f89a29f1df13d3df85cd58d49b6
title: Enterprise User DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-entpuserdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-entpuserdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f182e2b9dc0d677942715c93920242508fabab3787aa6b782bf0396e7b18275d
products:
  - Data 360
---
# Enterprise User DMO

## Object Properties

**Object API Name:** `ssot__EntpUser__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnterpriseSource](#enterprisesource)
- [FirstName](#firstname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastName](#lastname)
- [PrimaryUserName](#primaryusername)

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

### EnterpriseSource

- **Field API Name:** `ssot__EnterpriseSource__c`
- **Data Type:** TEXT
- **Description:** The origin or system from which the Enterprise User record was ingested.

### FirstName

- **Field API Name:** `ssot__FirstName__c`
- **Data Type:** TEXT
- **Description:** The given name of the Enterprise User.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier assigned to each Enterprise User within the system.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastName

- **Field API Name:** `ssot__LastName__c`
- **Data Type:** TEXT
- **Description:** The family name or surname of the Enterprise User.

### PrimaryUserName

- **Field API Name:** `ssot__PrimaryUserName__c`
- **Data Type:** TEXT
- **Description:** The main username used by the Enterprise User for logging into the system.
