---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33817a388a62c9d073bd679d94ece62762c700c5759eb8a3eec80cca89c04456
title: Course Offering Participant Result DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-courseofferingptcpresultdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingptcpresultdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80d639cd8f5cc075c8c26aa74c747d3c88f37f2eef9efbf5857a096e8f5ee076
products:
  - Data 360
---
# Course Offering Participant Result DMO

## Object Properties

**Object API Name:** `ssot__CourseOfferingPtcpResult__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EvaluatorContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **CourseOfferingParticipantId** has a FOREIGNKEY relationship with the [Course Offering Participant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingparticipantdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CourseOfferingParticipantId](#courseofferingparticipantid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DurationUnit](#durationunit)
- [EvaluatorContactId](#evaluatorcontactid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CourseOfferingParticipantId](#kq_courseofferingparticipantid)
- [KQ_EvaluatorContactId](#kq_evaluatorcontactid)
- [KQ_Id](#kq_id)
- [LetterGradeCode](#lettergradecode)
- [Name](#name)
- [NumericGradeNumber](#numericgradenumber)
- [ParticipantResultStatus](#participantresultstatus)
- [UnitsEarnedNumber](#unitsearnednumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CourseOfferingParticipantId

- **Field API Name:** `ssot__CourseOfferingParticipantId__c`
- **Data Type:** TEXT
- **Description:** The Course Offering Participant associated with the Course Offering Participant Result.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DurationUnit

- **Field API Name:** `ssot__DurationUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measurement for completion of the course.

### EvaluatorContactId

- **Field API Name:** `ssot__EvaluatorContactId__c`
- **Data Type:** TEXT
- **Description:** The Contact that assigns the result associated with the Course Offering Participant Result.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CourseOfferingPtcpResult record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CourseOfferingParticipantId

- **Field API Name:** `KQ_CourseOfferingParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseOfferingParticipantId

### KQ_EvaluatorContactId

- **Field API Name:** `KQ_EvaluatorContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EvaluatorContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LetterGradeCode

- **Field API Name:** `ssot__LetterGradeCode__c`
- **Data Type:** TEXT
- **Description:** The letter grade awarded to the participant for completing the course.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Course Offering Participant Result.

### NumericGradeNumber

- **Field API Name:** `ssot__NumericGradeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The value that's assigned to a Letter Grade.

### ParticipantResultStatus

- **Field API Name:** `ssot__ParticipantResultStatus__c`
- **Data Type:** TEXT
- **Description:** The type or status of the partcipant's result. For example, Pass or Fail.

### UnitsEarnedNumber

- **Field API Name:** `ssot__UnitsEarnedNumber__c`
- **Data Type:** DOUBLE
- **Description:** Units of value awarded for completing the course.
