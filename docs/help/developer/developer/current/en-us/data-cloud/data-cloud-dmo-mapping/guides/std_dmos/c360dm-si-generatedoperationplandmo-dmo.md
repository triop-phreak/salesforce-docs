---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf56f891ae2c0f0dec03de7623c086dd9bbc8b799059904a8ab55920cb6deda1
title: Generated Operation Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-generatedoperationplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-generatedoperationplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e585068aeadf2981501a18d4a3e10ddfb68de5e15a8fd90cedd393d79e0f7c4
products:
  - Data 360
---
# Generated Operation Plan DMO

## Object Properties

**Object API Name:** `ssot__GeneratedOperationPlan__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedReferenceId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **RelatedReferenceId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FeedbackIdentifier](#feedbackidentifier)
- [GeneratedOperationPlanType](#generatedoperationplantype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RelatedReferenceId](#kq_relatedreferenceid)
- [RelatedReferenceId](#relatedreferenceid)
- [RelatedReferenceObject](#relatedreferenceobject)
- [TopicDescription](#topicdescription)
- [TopicName](#topicname)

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

### FeedbackIdentifier

- **Field API Name:** `ssot__FeedbackIdentifier__c`
- **Data Type:** TEXT
- **Description:** Used to track feedback on the plan generation.

### GeneratedOperationPlanType

- **Field API Name:** `ssot__GeneratedOperationPlanType__c`
- **Data Type:** TEXT
- **Description:** The type of generated operation plan. For example, Summary, Executable.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GeneratedOperationPlan record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedReferenceId

- **Field API Name:** `KQ_RelatedReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedReferenceId

### RelatedReferenceId

- **Field API Name:** `ssot__RelatedReferenceId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related object. For example, Case, Opportunity.

### RelatedReferenceObject

- **Field API Name:** `ssot__RelatedReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Name of the related reference object.

### TopicDescription

- **Field API Name:** `ssot__TopicDescription__c`
- **Data Type:** TEXT
- **Description:** Description of the topic.

### TopicName

- **Field API Name:** `ssot__TopicName__c`
- **Data Type:** TEXT
- **Description:** Name of the topic.
