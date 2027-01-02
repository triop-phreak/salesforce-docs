---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a8347fd33f1b840522d660d5434df29240f871982b168d1fc9b82ee765a5d0c
title: Learning Program Plan Requirement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningprogramplanrqmtdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramplanrqmtdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13a8cba602b72dc5fbc36fe5de93da6b3ea02e8a4172dedb1889169081bd052f
products:
  - Data 360
---
# Learning Program Plan Requirement DMO

## Object Properties

**Object API Name:** `ssot__LearningProgramPlanRqmt__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReusableLearningProgramPlan** has a FOREIGNKEY relationship with the [Learning Program Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramplandmo-dmo.md) `Id` field.
- **LearningProgramPlanId** has a FOREIGNKEY relationship with the [Learning Program Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramplandmo-dmo.md) `Id` field.
- **LearningAchievementId** has a FOREIGNKEY relationship with the [Learning Achievement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningachievementdmo-dmo.md) `Id` field.


## Fields

- [CategoryText](#categorytext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DurationNumber](#durationnumber)
- [DurationUnit](#durationunit)
- [GroupNameText](#groupnametext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LearningAchievementId](#kq_learningachievementid)
- [KQ_LearningProgramPlanId](#kq_learningprogramplanid)
- [KQ_ReusableLearningProgramPlan](#kq_reusablelearningprogramplan)
- [LearningAchievementId](#learningachievementid)
- [LearningProgramPlanId](#learningprogramplanid)
- [MinimumNumericGradeNumber](#minimumnumericgradenumber)
- [Name](#name)
- [ReusableLearningProgramPlan](#reusablelearningprogramplan)
- [SequenceNumber](#sequencenumber)

### CategoryText

- **Field API Name:** `ssot__CategoryText__c`
- **Data Type:** TEXT
- **Description:** The category associated with the Learning Program Plan Requirement.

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
- **Description:** Description of a Learning Program Plan Requirement.

### DurationNumber

- **Field API Name:** `ssot__DurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The allocated length of time for completion of the requirement.

### DurationUnit

- **Field API Name:** `ssot__DurationUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measurement for length of time for completion of the requirement.

### GroupNameText

- **Field API Name:** `ssot__GroupNameText__c`
- **Data Type:** TEXT
- **Description:** The name of a group of courses.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearningProgramPlanRqmt record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningAchievementId

- **Field API Name:** `KQ_LearningAchievementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningAchievementId

### KQ_LearningProgramPlanId

- **Field API Name:** `KQ_LearningProgramPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramPlanId

### KQ_ReusableLearningProgramPlan

- **Field API Name:** `KQ_ReusableLearningProgramPlan__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReusableLearningProgramPlan

### LearningAchievementId

- **Field API Name:** `ssot__LearningAchievementId__c`
- **Data Type:** TEXT
- **Description:** Required. This is a One to One (1:1) relationship field. LearningProgramPlanRqmts is the relationship name and Learning Achievement is the referenced object. Maximum size is 15 characters.

### LearningProgramPlanId

- **Field API Name:** `ssot__LearningProgramPlanId__c`
- **Data Type:** TEXT
- **Description:** The Learning Program Plan that the requirement belongs to.

### MinimumNumericGradeNumber

- **Field API Name:** `ssot__MinimumNumericGradeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The minimum numeric grade that's  required to meet the learning program plan requirement. This is applicable to Learner Program and Course Offering Participant Result.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning Program Plan Requirement.

### ReusableLearningProgramPlan

- **Field API Name:** `ssot__ReusableLearningProgramPlan__c`
- **Data Type:** TEXT
- **Description:** The reusable Learning Program Plan that's  associated with the requirement.

### SequenceNumber

- **Field API Name:** `ssot__SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The order that the course or other requirement must betaken within a Learning Program Plan.
