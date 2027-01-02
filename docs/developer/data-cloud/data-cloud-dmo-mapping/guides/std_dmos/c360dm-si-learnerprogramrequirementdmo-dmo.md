---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 553383807aaa6b74010257579ccbd26a96d9fced5c5c931b4918dcefa8b9a898
title: Learner Program Requirement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learnerprogramrequirementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerprogramrequirementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2540b3ec755abd7b4ffd16ea5874473389c900c0328ceaa2549af6a1a667eb8d
products:
  - Data 360
---
# Learner Program Requirement DMO

## Object Properties

**Object API Name:** `ssot__LearnerProgramRequirement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearningProgramPlanRqmtId** has a FOREIGNKEY relationship with the [Learning Program Plan Requirement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramplanrqmtdmo-dmo.md) `Id` field.
- **LearnerProgramId** has a FOREIGNKEY relationship with the [Learner Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerprogramdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LearnerProgramId](#kq_learnerprogramid)
- [KQ_LearningProgramPlanRqmtId](#kq_learningprogramplanrqmtid)
- [LearnerProgramId](#learnerprogramid)
- [LearningProgramPlanRqmtId](#learningprogramplanrqmtid)
- [Name](#name)
- [Status](#status)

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
- **Description:** Description of a Learner Program Requirement.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearnerProgramRequirement record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearnerProgramId

- **Field API Name:** `KQ_LearnerProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerProgramId

### KQ_LearningProgramPlanRqmtId

- **Field API Name:** `KQ_LearningProgramPlanRqmtId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramPlanRqmtId

### LearnerProgramId

- **Field API Name:** `ssot__LearnerProgramId__c`
- **Data Type:** TEXT
- **Description:** Learning Program Plan assigned to a learner.

### LearningProgramPlanRqmtId

- **Field API Name:** `ssot__LearningProgramPlanRqmtId__c`
- **Data Type:** TEXT
- **Description:** The Learning Program Plan that the requirement is related to.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learner Program Requirement.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** Status of the learner's progress towards meeting the requirement.
