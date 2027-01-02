---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9798fe89262b74e81465133467b6cbdbb7510f5a8d5e0c0bd771c90fc96d902
title: Website Web Store DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-websitewebstoredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websitewebstoredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 417450b0ed4a9843dd1d5c65393b6dff6d7a37b8dc3e3b78ad3439bcea073f97
products:
  - Data 360
---
# Website Web Store DMO

## Object Properties

**Object API Name:** `ssot__WebsiteWebStore__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **WebStoreId** has a FOREIGNKEY relationship with the [Web Store DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-webstoredmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_WebStoreId](#kq_webstoreid)
- [LastModifiedDate](#lastmodifieddate)
- [WebsiteId](#websiteid)
- [WebStoreId](#webstoreid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** Required. A unique, system-generated identifier for this WebsiteWebStore record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_WebStoreId

- **Field API Name:** `KQ_WebStoreId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WebStoreId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### WebsiteId

- **Field API Name:** `ssot__WebsiteId__c`
- **Data Type:** TEXT
- **Description:** A site that's  hosted on the internet.

### WebStoreId

- **Field API Name:** `ssot__WebStoreId__c`
- **Data Type:** TEXT
- **Description:** ID of the web store associated with the experience site. This is a One to One (1:1) relationship field. WebsiteWebStores is the relationship name and Web Store is the referenced object. Maximum size is 15 characters.
