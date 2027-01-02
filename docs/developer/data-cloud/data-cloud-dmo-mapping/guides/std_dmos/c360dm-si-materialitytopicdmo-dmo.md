---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b599f90ea4226204f01e808f96fbbc3a5101a8636f09dee221f9286fc6e3f336
title: Materiality Topic DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-materialitytopicdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-materialitytopicdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f73ce9092c0c6e45f2b0d48387febe6bc8968830188a57d844525aebf8f574c3
products:
  - Data 360
---
# Materiality Topic DMO

## Object Properties

**Object API Name:** `ssot__MaterialityTopic__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentTopicId** has a FOREIGNKEY relationship with the [Materiality Topic DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-materialitytopicdmo-dmo.md) `Id` field.


## Fields

- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsMaterial](#ismaterial)
- [KQ_Id](#kq_id)
- [KQ_ParentTopicId](#kq_parenttopicid)
- [Name](#name)
- [ParentTopicId](#parenttopicid)
- [SortOrderNumber](#sortordernumber)

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** The category of the materiality topic.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the materiality topic.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this MaterialityTopic record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsMaterial

- **Field API Name:** `IsMaterial__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the materiality topic warrants a report (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentTopicId

- **Field API Name:** `KQ_ParentTopicId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentTopicId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the materiality topic.

### ParentTopicId

- **Field API Name:** `ssot__ParentTopicId__c`
- **Data Type:** TEXT
- **Description:** The parent materiality topic associated with the record.

### SortOrderNumber

- **Field API Name:** `ssot__SortOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** The order in a sequence that the topic is sorted relative to other topics.
