---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9b63f24f2a1f6a28d2ef34f6e9c0b4e59722650d2d005a4e80eac713735ed6a
title: Course Offering Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-courseofferingparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f37e4c9649b252c03ba92c90fd9db8428f618e5396f1066a506b5602be85b279
products:
  - Data 360
---
# Course Offering Participant DMO

## Object Properties

**Object API Name:** `ssot__CourseOfferingParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CourseOfferingId** has a FOREIGNKEY relationship with the [Course Offering DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-courseofferingdmo-dmo.md) `Id` field.
- **AcademicTermEnrollmentId** has a FOREIGNKEY relationship with the [Academic Term Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermenrollmentdmo-dmo.md) `Id` field.
- **ParticipantContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ParticipantAccountId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [AcademicTermEnrollmentId](#academictermenrollmentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CourseAttemptsType](#courseattemptstype)
- [CourseOfferingId](#courseofferingid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DistanceLearningStatus](#distancelearningstatus)
- [DroppedDateTime](#droppeddatetime)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IntervalLearnerLoadPercent](#intervallearnerloadpercent)
- [IsAbroad](#isabroad)
- [IsContinuingCourse](#iscontinuingcourse)
- [IsRepeatAttempt](#isrepeatattempt)
- [KQ_AcademicTermEnrollmentId](#kq_academictermenrollmentid)
- [KQ_CourseOfferingId](#kq_courseofferingid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantAccountId](#kq_participantaccountid)
- [KQ_ParticipantContactId](#kq_participantcontactid)
- [Name](#name)
- [ParticipantAccountId](#participantaccountid)
- [ParticipantAffiliation](#participantaffiliation)
- [ParticipantContactId](#participantcontactid)
- [ParticipationStatus](#participationstatus)
- [PriorExpLearningType](#priorexplearningtype)
- [RegistrationDateTime](#registrationdatetime)
- [StartDate](#startdate)
- [StudyLocationIdentifier](#studylocationidentifier)
- [StudyLocationPercent](#studylocationpercent)
- [SummaryText](#summarytext)

### AcademicTermEnrollmentId

- **Field API Name:** `ssot__AcademicTermEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** The Course Offering associated with the Course Offering Participant.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CourseAttemptsType

- **Field API Name:** `CourseAttemptsType__c`
- **Data Type:** TEXT
- **Description:** Specifies the number of times that the learner has taken the course.

### CourseOfferingId

- **Field API Name:** `ssot__CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** The Course Offering associated with the Course Offering Participant.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DistanceLearningStatus

- **Field API Name:** `DistanceLearningStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the learner's distance learning status during the academic term enrollment.

### DroppedDateTime

- **Field API Name:** `ssot__DroppedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the student removed the course from the registration.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the participant's involvement in the course ended.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CourseOfferingParticipant record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IntervalLearnerLoadPercent

- **Field API Name:** `IntervalLearnerLoadPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of a full time equivalence undertaken by the course offering participant in a given academic interval.

### IsAbroad

- **Field API Name:** `IsAbroad__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the learner resides outside of the country where the educational institution is located during most of the academic term enrollment.

### IsContinuingCourse

- **Field API Name:** `IsContinuingCourse__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the course offering is continuing from a previous academic session.

### IsRepeatAttempt

- **Field API Name:** `ssot__IsRepeatAttempt__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the participant has previously taken the course (true) or not (false).

### KQ_AcademicTermEnrollmentId

- **Field API Name:** `KQ_AcademicTermEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermEnrollmentId

### KQ_CourseOfferingId

- **Field API Name:** `KQ_CourseOfferingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CourseOfferingId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParticipantAccountId

- **Field API Name:** `KQ_ParticipantAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantAccountId

### KQ_ParticipantContactId

- **Field API Name:** `KQ_ParticipantContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantContactId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Course Offering Participant.

### ParticipantAccountId

- **Field API Name:** `ssot__ParticipantAccountId__c`
- **Data Type:** TEXT
- **Description:** The Account associated with the Course Offering Participant.

### ParticipantAffiliation

- **Field API Name:** `ssot__ParticipantAffiliation__c`
- **Data Type:** TEXT
- **Description:** The participant's role in the course.

### ParticipantContactId

- **Field API Name:** `ssot__ParticipantContactId__c`
- **Data Type:** TEXT
- **Description:** The Contact record associated with the Course Offering Participant.

### ParticipationStatus

- **Field API Name:** `ssot__ParticipationStatus__c`
- **Data Type:** TEXT
- **Description:** The Course Participation Status of the participant.

### PriorExpLearningType

- **Field API Name:** `PriorExpLearningType__c`
- **Data Type:** TEXT
- **Description:** Specifies the accreditation through prior experiential learning obtained by the course offering participant.

### RegistrationDateTime

- **Field API Name:** `ssot__RegistrationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the student registered for the course.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the participant's involvement in the course began.

### StudyLocationIdentifier

- **Field API Name:** `StudyLocationIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of a learner's study location that's associated with the academic term enrollment.

### StudyLocationPercent

- **Field API Name:** `StudyLocationPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of time that the learner spends at the primary study location during the academic term enrollment.

### SummaryText

- **Field API Name:** `ssot__SummaryText__c`
- **Data Type:** TEXT
- **Description:** The summary associated with the Course Offering Participant.
