---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a5f1b9e106ece32e43b434765ea05aef539eab3bc15c10e55b58141a9b7f94a
title: Learner Program Requirement Progress DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learnerprogramrqmtprogressdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerprogramrqmtprogressdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 943c8a179bc4fda42c137b25bfaf4864be7df9c7e03be847d7e2be03f2412912
products:
  - Data 360
---
# Learner Program Requirement Progress DMO

## Object Properties

**Object API Name:** `ssot__LearnerProgramRqmtProgress__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearningOutcomeItemId** has a FOREIGNKEY relationship with the [Learning Outcome Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningoutcomeitemdmo-dmo.md) `Id` field.
- **LearnerProgramRequirementId** has a FOREIGNKEY relationship with the [Learner Program Requirement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerprogramrequirementdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DurationNumber](#durationnumber)
- [DurationUnit](#durationunit)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LearnerProgramRequirementId](#kq_learnerprogramrequirementid)
- [KQ_LearningOutcomeItemId](#kq_learningoutcomeitemid)
- [LearnerProgramRequirementId](#learnerprogramrequirementid)
- [LearningOutcomeItemId](#learningoutcomeitemid)
- [Name](#name)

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
- **Description:** Description of a Learning Program Requirement Progress.

### DurationNumber

- **Field API Name:** `ssot__DurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The allocated length of time for completion of the Requirement.

### DurationUnit

- **Field API Name:** `ssot__DurationUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measurement for length of time for the completion of the Requirement.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearnerProgramRqmtProgress record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearnerProgramRequirementId

- **Field API Name:** `KQ_LearnerProgramRequirementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerProgramRequirementId

### KQ_LearningOutcomeItemId

- **Field API Name:** `KQ_LearningOutcomeItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningOutcomeItemId

### LearnerProgramRequirementId

- **Field API Name:** `ssot__LearnerProgramRequirementId__c`
- **Data Type:** TEXT
- **Description:** Reference to a Learner Program Requirement.

### LearningOutcomeItemId

- **Field API Name:** `ssot__LearningOutcomeItemId__c`
- **Data Type:** TEXT
- **Description:** Learning Outcome Item used to fulfill the Requirement.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learner Program Requirement Progress.
