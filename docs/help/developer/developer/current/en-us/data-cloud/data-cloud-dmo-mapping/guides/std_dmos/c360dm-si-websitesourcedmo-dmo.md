---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afcbec54e6ec83bc52dc38e82e776a088a68b3bfb102135386819d903d93cd77
title: Website Source DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-websitesourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websitesourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6fd4f3a1be21d9e8d933717ac0d840a54168159aa5c170ce45ae44de0486859
products:
  - Data 360
---
# Website Source DMO

## Object Properties

**Object API Name:** `ssot__WebsiteSource__dlm`  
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
- [Name](#name)
- [WebsiteSourceMedium](#websitesourcemedium)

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
- **Description:** Required. A unique, system-generated identifier for this WebsiteSource record. Maximum size is 15 characters.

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
- **Description:** The name of the source providing traffic to the website. Example : LinkedIn, Google cpc search, Google email.

### WebsiteSourceMedium

- **Field API Name:** `ssot__WebsiteSourceMedium__c`
- **Data Type:** TEXT
- **Description:** Website Source Medium.
