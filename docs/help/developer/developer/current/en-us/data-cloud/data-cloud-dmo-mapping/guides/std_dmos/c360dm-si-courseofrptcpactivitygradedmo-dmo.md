---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e3c3d50cd22e385f6480aacf20dcde03639e8eb15f8f1f2003c25cd408f5426
title: Course Offering Ptcp Activity Grade DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-courseofrptcpactivitygradedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofrptcpactivitygradedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20f6745d81b62c259de7c311e81ef26e00b8e38282dcb9de94a3531fa3ebd7ed
products:
  - Data 360
---
# Course Offering Ptcp Activity Grade DMO

## Object Properties

**Object API Name:** `ssot__CourseOfrPtcpActivityGrade__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CourseOfferingParticipantId** has a FOREIGNKEY relationship with the [Course Offering Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingparticipantdmo-dmo.md) `Id` field.
- **CourseOfferingRubricId** has a FOREIGNKEY relationship with the [Course Offering Rubric DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingrubricdmo-dmo.md) `Id` field.


## Fields

- [ActivityType](#activitytype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Comments](#comments)
- [CourseOfferingParticipantId](#courseofferingparticipantid)
- [CourseOfferingRubricId](#courseofferingrubricid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsIncomplete](#isincomplete)
- [IsInProgress](#isinprogress)
- [IsLate](#islate)
- [IsMissing](#ismissing)
- [KQ_CourseOfferingParticipantId](#kq_courseofferingparticipantid)
- [KQ_CourseOfferingRubricId](#kq_courseofferingrubricid)
- [KQ_Id](#kq_id)
- [LetterGradeText](#lettergradetext)
- [MaximumMarksNumber](#maximummarksnumber)
- [Name](#name)
- [PercentileRankPercent](#percentilerankpercent)
- [ScoreDate](#scoredate)
- [ScoreNumber](#scorenumber)
- [ScoreStatus](#scorestatus)

### ActivityType

- **Field API Name:** `ssot__ActivityType__c`
- **Data Type:** TEXT
- **Description:** The type of activity for the grade.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Comments

- **Field API Name:** `ssot__Comments__c`
- **Data Type:** TEXT
- **Description:** Comments for the grade.

### CourseOfferingParticipantId

- **Field API Name:** `ssot__CourseOfferingParticipantId__c`
- **Data Type:** TEXT
- **Description:** The participant associated with the grade.

### CourseOfferingRubricId

- **Field API Name:** `ssot__CourseOfferingRubricId__c`
- **Data Type:** TEXT
- **Description:** The course offering rubric used to assess the grade.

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
- **Description:** Required. A unique, system-generated identifier for this CourseOfrPtcpActivityGrade record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsIncomplete

- **Field API Name:** `ssot__IsIncomplete__c`
- **Data Type:** BOOLEAN
- **Description:** This is used to indicate that the student's work product was submitted but it is deemed incomplete by the teacher.

### IsInProgress

- **Field API Name:** `ssot__IsInProgress__c`
- **Data Type:** BOOLEAN
- **Description:** This is used to indicate that the associated work activity was assigned and student's work product is not yet expected to have been submitted.

### IsLate

- **Field API Name:** `ssot__IsLate__c`
- **Data Type:** BOOLEAN
- **Description:** This is used to indicate that the associated work activity was assigned and student's work product is not yet expected to be submitted.

### IsMissing

- **Field API Name:** `ssot__IsMissing__c`
- **Data Type:** BOOLEAN
- **Description:** This is used to indicate that the student's work product has not been submitted.

### KQ_CourseOfferingParticipantId

- **Field API Name:** `KQ_CourseOfferingParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseOfferingParticipantId

### KQ_CourseOfferingRubricId

- **Field API Name:** `KQ_CourseOfferingRubricId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseOfferingRubricId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LetterGradeText

- **Field API Name:** `ssot__LetterGradeText__c`
- **Data Type:** TEXT
- **Description:** The letter grade achieved.

### MaximumMarksNumber

- **Field API Name:** `ssot__MaximumMarksNumber__c`
- **Data Type:** DOUBLE
- **Description:** The maximum value that can be achieved for the grade.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Course Offering Activity Grade.

### PercentileRankPercent

- **Field API Name:** `ssot__PercentileRankPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentile rank of the grade.

### ScoreDate

- **Field API Name:** `ssot__ScoreDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the grade was achieved.

### ScoreNumber

- **Field API Name:** `ssot__ScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** The numerical grade achieved.

### ScoreStatus

- **Field API Name:** `ssot__ScoreStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the grade.
