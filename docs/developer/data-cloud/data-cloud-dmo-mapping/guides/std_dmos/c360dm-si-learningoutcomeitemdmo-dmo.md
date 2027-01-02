---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac6f7e867961bb79382b240bce3bc963e9a7f49624ee66eaa271167057e8153c
title: Learning Outcome Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningoutcomeitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningoutcomeitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0bd75e960c9f0d514cf2bca0bba51106adace3d9e33e7ff7328adc086eb1c3b
products:
  - Data 360
---
# Learning Outcome Item DMO

## Object Properties

**Object API Name:** `ssot__LearningOutcomeItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearningId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.
- **LearningAchievementId** has a FOREIGNKEY relationship with the [Learning Achievement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningachievementdmo-dmo.md) `Id` field.


## Fields

- [CategoryText](#categorytext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DurationNumber](#durationnumber)
- [DurationUnit](#durationunit)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LearningAchievementId](#kq_learningachievementid)
- [KQ_LearningId](#kq_learningid)
- [LearningAchievementId](#learningachievementid)
- [LearningId](#learningid)
- [MinimumNumericGradeNumber](#minimumnumericgradenumber)
- [Name](#name)

### CategoryText

- **Field API Name:** `ssot__CategoryText__c`
- **Data Type:** TEXT
- **Description:** The category associated with the Learning Outcome Item.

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

### DurationNumber

- **Field API Name:** `ssot__DurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The allocated length of time for completion of the Learning.

### DurationUnit

- **Field API Name:** `ssot__DurationUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measurement for the length of time for completion.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearningOutcomeItem record. Maximum size is 15 characters.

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

### KQ_LearningId

- **Field API Name:** `KQ_LearningId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningId

### LearningAchievementId

- **Field API Name:** `ssot__LearningAchievementId__c`
- **Data Type:** TEXT
- **Description:** The Learning Achievement that's granted upon the completion of the Learning.

### LearningId

- **Field API Name:** `ssot__LearningId__c`
- **Data Type:** TEXT
- **Description:** Name of the mapping between the Learning and the Learning Achievements that it provides.

### MinimumNumericGradeNumber

- **Field API Name:** `ssot__MinimumNumericGradeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The minimum numeric grade that's  required to achieve the learning outcome. This is applicable to Learner Program and Course Offering Participant Result.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning Outcome Item.
