---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35fb85488d853012b215088aef8508eb2ff894f8e7aaf131963b9d2d28478c3f
title: AI Agent Topic DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-aiagenttopicdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttopicdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62d667161d1ea4e6b6d154891c3c8f13fa729e688f5d7aba936f3998e94dd992
products:
  - Data 360
---
# AI Agent Topic DMO

A collection of functions or topics used for a specific domain, associated to an Agent. E.g. Order Inquiry Topic, Flight Order Topic, Case Mgmt. Topic etc

## Object Properties

**Object API Name:** `ssot__AiAgentTopic__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeveloperName](#developername)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Label](#label)
- [TopicType](#topictype)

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

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** Developer Name of topic defined for an agent

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** External source id for an agent

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Label

- **Field API Name:** `ssot__Label__c`
- **Data Type:** TEXT
- **Description:** Label of the topic

### TopicType

- **Field API Name:** `TopicType__c`
- **Data Type:** TEXT
- **Description:** Type of topic for an agent
