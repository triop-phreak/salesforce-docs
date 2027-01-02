---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a0aa4d39dbd3eb0f5a564c6bcdf546148682ac4a9aaf9018310f9a086a80db9
title: Marketing Journey Activity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-marketingjourneyactivitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketingjourneyactivitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6b85b6ffc6658a5aca46c680985f320578a9f7dddce0356c01f8da450377855
products:
  - Data 360
---
# Marketing Journey Activity DMO

## Object Properties

**Object API Name:** `ssot__MarketingJourneyActivity__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **MarketingJourneyId** has a FOREIGNKEY relationship with the [Marketing Journey DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketingjourneydmo-dmo.md) `Id` field.


## Fields

- [ActivityObjectId](#activityobjectid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_MarketingJourneyId](#kq_marketingjourneyid)
- [LastModifiedDate](#lastmodifieddate)
- [MarketingJourneyId](#marketingjourneyid)
- [Name](#name)
- [Type](#type)

### ActivityObjectId

- **Field API Name:** `ssot__ActivityObjectId__c`
- **Data Type:** TEXT
- **Description:** The id of a record in an object such as EmailEngagement that's  related to the Market Journey Activity.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** A long description of the Market Journey Activity.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MarketingJourneyActivity record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MarketingJourneyId

- **Field API Name:** `KQ_MarketingJourneyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketingJourneyId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### MarketingJourneyId

- **Field API Name:** `ssot__MarketingJourneyId__c`
- **Data Type:** TEXT
- **Description:** A configurable, automated marketing campaign.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Description of a Market Journey Activity.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** Describes the type of Market Journey Activity.
