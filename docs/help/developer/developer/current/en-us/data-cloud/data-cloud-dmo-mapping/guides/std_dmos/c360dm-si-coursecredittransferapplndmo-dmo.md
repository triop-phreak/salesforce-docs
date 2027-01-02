---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d8d1fa1867450df0590cc0cba3948dd71cf2493bf57472e79d7ed10e19ce69c
title: Course Credit Transfer Appln DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-coursecredittransferapplndmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coursecredittransferapplndmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de449a2ddc7d7a3cee711eebdede58aaa81bbee1758d5db67f9247175491bdc6
products:
  - Data 360
---
# Course Credit Transfer Appln DMO

Represents details about a student's course credit transfer application.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CourseCreditTransferAppln_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ApprovedLearningEquivalencyId** has a FOREIGNKEY relationship with the [Learning Equivalency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningequivalencydmo-dmo.md) `Id` field.
- **ApprovedLearningId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **RequestedLearningEquivalencyId** has a FOREIGNKEY relationship with the [Learning Equivalency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningequivalencydmo-dmo.md) `Id` field.
- **RequestedLearningId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.


## Fields

- [ApprovedLearningEquivalencyId](#approvedlearningequivalencyid)
- [ApprovedLearningId](#approvedlearningid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CourseCreditTransferApplnName](#coursecredittransferapplnname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ApprovedLearningEquivalencyId](#kq_approvedlearningequivalencyid)
- [KQ_ApprovedLearningId](#kq_approvedlearningid)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [KQ_RequestedLearningEquivalencyId](#kq_requestedlearningequivalencyid)
- [KQ_RequestedLearningId](#kq_requestedlearningid)
- [LearningAcademicSeasonText](#learningacademicseasontext)
- [LearningAcademicYearDate](#learningacademicyeardate)
- [LearningDurationNumber](#learningdurationnumber)
- [LearningDurationUnit](#learningdurationunit)
- [LearningIdentifier](#learningidentifier)
- [LearningLetterGradeText](#learninglettergradetext)
- [LearningName](#learningname)
- [LearningNumericGradeNumber](#learningnumericgradenumber)
- [ProviderName](#providername)
- [RequestedLearningEquivalencyId](#requestedlearningequivalencyid)
- [RequestedLearningId](#requestedlearningid)
- [Status](#status)

### ApprovedLearningEquivalencyId

- **Field API Name:** `ApprovedLearningEquivalencyId__c`
- **Data Type:** TEXT
- **Description:** The Learning Equivalency approved for the Course Transfer Application record.

### ApprovedLearningId

- **Field API Name:** `ApprovedLearningId__c`
- **Data Type:** TEXT
- **Description:** The approved learning approved for the course credit transfer application.

### CaseId

- **Field API Name:** `CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the CourseCreditTransferAppln record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CourseCreditTransferApplnName

- **Field API Name:** `CourseCreditTransferApplnName__c`
- **Data Type:** TEXT
- **Description:** The name of the Course Credit Transfer Application

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ApprovedLearningEquivalencyId

- **Field API Name:** `KQ_ApprovedLearningEquivalencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApprovedLearningEquivalencyId

### KQ_ApprovedLearningId

- **Field API Name:** `KQ_ApprovedLearningId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApprovedLearningId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RequestedLearningEquivalencyId

- **Field API Name:** `KQ_RequestedLearningEquivalencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestedLearningEquivalencyId

### KQ_RequestedLearningId

- **Field API Name:** `KQ_RequestedLearningId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestedLearningId

### LearningAcademicSeasonText

- **Field API Name:** `LearningAcademicSeasonText__c`
- **Data Type:** TEXT
- **Description:** The academic season of the external course.

### LearningAcademicYearDate

- **Field API Name:** `LearningAcademicYearDate__c`
- **Data Type:** DATEONLY
- **Description:** The academic year of the external course.

### LearningDurationNumber

- **Field API Name:** `LearningDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The duration of the external course completed by the applicant.

### LearningDurationUnit

- **Field API Name:** `LearningDurationUnit__c`
- **Data Type:** TEXT
- **Description:** The units for the External Course Duration

### LearningIdentifier

- **Field API Name:** `LearningIdentifier__c`
- **Data Type:** TEXT
- **Description:** Classification of Instructional Programming identifier for the program or field of study.

### LearningLetterGradeText

- **Field API Name:** `LearningLetterGradeText__c`
- **Data Type:** TEXT
- **Description:** The student's letter grade in the course at the external institution.

### LearningName

- **Field API Name:** `LearningName__c`
- **Data Type:** TEXT
- **Description:** The name of the course taken at the external institute.

### LearningNumericGradeNumber

- **Field API Name:** `LearningNumericGradeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The student's numeric grade in the course at the external institution.

### ProviderName

- **Field API Name:** `ProviderName__c`
- **Data Type:** TEXT
- **Description:** The name of the provider of external credit.

### RequestedLearningEquivalencyId

- **Field API Name:** `RequestedLearningEquivalencyId__c`
- **Data Type:** TEXT
- **Description:** The Learning Equivalency requested in the Course Transfer Application record.

### RequestedLearningId

- **Field API Name:** `RequestedLearningId__c`
- **Data Type:** TEXT
- **Description:** The requested learning associated with the course credit transfer application.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the course credit transfer application.
