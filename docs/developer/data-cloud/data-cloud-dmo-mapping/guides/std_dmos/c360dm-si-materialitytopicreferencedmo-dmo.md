---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ccdcdc9765070e5b67d621de5da9771fbbe02bbc96f4c0f447edab95c852c3a
title: Materiality Topic Reference DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-materialitytopicreferencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-materialitytopicreferencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f67d96adb9d5ac0948cb87823a7f3db309abfa848a07d59d88eaa440f4a03a7
products:
  - Data 360
---
# Materiality Topic Reference DMO

## Object Properties

**Object API Name:** `ssot__MaterialityTopicReference__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SeeAlsoId** has a FOREIGNKEY relationship with the [Materiality Topic DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-materialitytopicdmo-dmo.md) `Id` field.
- **TopicId** has a FOREIGNKEY relationship with the [Materiality Topic DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-materialitytopicdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SeeAlsoId](#kq_seealsoid)
- [KQ_TopicId](#kq_topicid)
- [Name](#name)
- [SeeAlsoId](#seealsoid)
- [TopicId](#topicid)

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
- **Description:** A unique, system-generated identifier for this MaterialityTopicReference record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SeeAlsoId

- **Field API Name:** `KQ_SeeAlsoId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SeeAlsoId

### KQ_TopicId

- **Field API Name:** `KQ_TopicId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TopicId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the materiality topic reference.

### SeeAlsoId

- **Field API Name:** `ssot__SeeAlsoId__c`
- **Data Type:** TEXT
- **Description:** The topic that suggests a related topic of interest to users.

### TopicId

- **Field API Name:** `ssot__TopicId__c`
- **Data Type:** TEXT
- **Description:** The topic associated with another topic.
