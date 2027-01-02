---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ae8e3e3956ef7d5bdd1fde12f0c2b8b8f0f749820e76987fdd434323d0ab49b
title: Marketing Journey DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-marketingjourneydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketingjourneydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80910b7ed07fa3ee0cf89e957c02c7ced29a482e3643f9b6417969b6b526e507
products:
  - Data 360
---
# Marketing Journey DMO

## Object Properties

**Object API Name:** `ssot__MarketingJourney__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactEntryMode](#contactentrymode)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [LastPublishedDate](#lastpublisheddate)
- [Name](#name)
- [OriginalMarketingJourneyId](#originalmarketingjourneyid)
- [Status](#status)
- [StatusDescription](#statusdescription)
- [VersionNumber](#versionnumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactEntryMode

- **Field API Name:** `ssot__ContactEntryMode__c`
- **Data Type:** TEXT
- **Description:** Values of Contact Entry Mode: Multiple Entries, One and Done, Single Entry Across All Versions.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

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
- **Description:** A short statement of the purpose of the Marketing Journey.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key. This is populated with the Journey Version ID in data cloud.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### LastPublishedDate

- **Field API Name:** `ssot__LastPublishedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the journey was published. Deprecated until the need in data cloud is determined.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Marketing Journey.

### OriginalMarketingJourneyId

- **Field API Name:** `ssot__OriginalMarketingJourneyId__c`
- **Data Type:** TEXT
- **Description:** The Id of the Marketing Journey that's  constant across all versions.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** Values of Marketing Journey Status: Draft, Published, Deleted, Running. Deprecated until the need in data cloud is determined.

### StatusDescription

- **Field API Name:** `ssot__StatusDescription__c`
- **Data Type:** TEXT
- **Description:** Additional detail about the Journey status.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** TEXT
- **Description:** Version number, For example,, 1, 2, 3, 4.
