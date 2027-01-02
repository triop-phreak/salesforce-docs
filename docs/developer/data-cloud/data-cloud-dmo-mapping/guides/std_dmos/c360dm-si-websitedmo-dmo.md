---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87bc586c492383e85ececd77989a8cec037bd297c34cd1854d6a8af8f5e56335
title: Website DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-websitedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websitedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1a2f40623b66d0750524c3544e83f89ffd41519c9ca2a044b707979ea1feb87
products:
  - Data 360
---
# Website DMO

## Object Properties

**Object API Name:** `ssot__Website__dlm`  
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
- [URL](#url)
- [WebsiteGroup](#websitegroup)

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
- **Description:** Required. A unique, system-generated identifier for this Website record. Maximum size is 15 characters.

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
- **Description:** The name of the Web Site.

### URL

- **Field API Name:** `ssot__URL__c`
- **Data Type:** TEXT
- **Description:** The URL address that leads to the website.

### WebsiteGroup

- **Field API Name:** `ssot__WebsiteGroup__c`
- **Data Type:** TEXT
- **Description:** Website Group.
