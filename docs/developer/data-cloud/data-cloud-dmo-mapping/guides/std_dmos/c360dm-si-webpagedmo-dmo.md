---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36cca65bba7047a84dac1587cc4e616a9f46328e2665a84e4998cd5aa79ade82
title: Webpage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-webpagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-webpagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84fb659c69a27ce1aa382b2d598f2dc34e4b60a2cf6ea8bd4be3cce9365290f0
products:
  - Data 360
---
# Webpage DMO

## Object Properties

**Object API Name:** `ssot__Webpage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HostName](#hostname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Path](#path)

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

### HostName

- **Field API Name:** `ssot__HostName__c`
- **Data Type:** TEXT
- **Description:** The domain name of the server that hosts the webpage.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Webpage record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Path

- **Field API Name:** `ssot__Path__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the path.
