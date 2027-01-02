---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33599b2f80091d1293aad56a685d2558e0664c62a2708abbace570411421817b
title: Learning Foundation Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningfoundationitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningfoundationitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 267e5d8bcfd669e378267f14a46eab4191bdc88a1eee35d1a39f24751cc066b9
products:
  - Data 360
---
# Learning Foundation Item DMO

## Object Properties

**Object API Name:** `ssot__LearningFoundationItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearningId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.
- **LearningAchievementId** has a FOREIGNKEY relationship with the [Learning Achievement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningachievementdmo-dmo.md) `Id` field.


## Fields

- [Category](#category)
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
- [Type](#type)

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** The category associated with the Learning Foundation Item.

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
- **Description:** The unit of measurement for length of time for completion of the Learning. Example values include Credit Hours, Clock Hours, No Credit, Continuing Education Units, Other.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearningFoundationItem record. Maximum size is 15 characters.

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
- **Description:** A modeled qualification, achievement, or other program outcome used for the Learning Foundation.

### LearningId

- **Field API Name:** `ssot__LearningId__c`
- **Data Type:** TEXT
- **Description:** Prerequisite, co-requisite or recommended Learning to attain a Learning Achievement.

### MinimumNumericGradeNumber

- **Field API Name:** `ssot__MinimumNumericGradeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The minimum numeric grade that's  required to meet the learning foundation requirement. This is applicable to Learner Program and Course Offering Participant Result.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning Foundation Item.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** Type of Foundation. Example values: Prerequisite, Co-requisite, Recommended.
