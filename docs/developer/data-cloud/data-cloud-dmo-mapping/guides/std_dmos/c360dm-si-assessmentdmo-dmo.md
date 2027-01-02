---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12cd0f49368d58c9edee78cf001ba3241e1c37cc06539ff5b362876e523b43b7
title: Assessment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-assessmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fd3480cf7a33fb89247204deeac210f1512b0033f74f3b701c9ac243e0e9044
products:
  - Data 360
---
# Assessment DMO

## Object Properties

**Object API Name:** `ssot__Assessment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentDefinitionId** has a FOREIGNKEY relationship with the [Assessment Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdefinitiondmo-dmo.md) `Id` field.
- **AssessmentContextId** has a FOREIGNKEY relationship with the [Visit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-visitdmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AssessmentContextId** has a FOREIGNKEY relationship with the [Complaint DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-complaintdmo-dmo.md) `Id` field.
- **AssessmentContextId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **AssessmentContextId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **AssessmentContextId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **SubjectId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParentAssessmentId** has a FOREIGNKEY relationship with the [Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdmo-dmo.md) `Id` field.


## Fields

- [AssessmentContextId](#assessmentcontextid)
- [AssessmentContextObjectName](#assessmentcontextobjectname)
- [AssessmentDefinitionId](#assessmentdefinitionid)
- [AssessmentStatus](#assessmentstatus)
- [AssessmentTaskName](#assessmenttaskname)
- [AssessmentType](#assessmenttype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDateTime](#effectivedatetime)
- [ExpirationDateTime](#expirationdatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AssessmentContextId](#kq_assessmentcontextid)
- [KQ_AssessmentDefinitionId](#kq_assessmentdefinitionid)
- [KQ_Id](#kq_id)
- [KQ_ParentAssessmentId](#kq_parentassessmentid)
- [KQ_SubjectId](#kq_subjectid)
- [Name](#name)
- [ParentAssessmentId](#parentassessmentid)
- [Score](#score)
- [SubjectId](#subjectid)
- [SubjectObjectName](#subjectobjectname)

### AssessmentContextId

- **Field API Name:** `ssot__AssessmentContextId__c`
- **Data Type:** TEXT
- **Description:** Reference to the assessment context. For example, Application, Complaint.

### AssessmentContextObjectName

- **Field API Name:** `ssot__AssessmentContextObjectName__c`
- **Data Type:** TEXT
- **Description:** Name of the Assessment Context object. For example, Application, Complaint.

### AssessmentDefinitionId

- **Field API Name:** `ssot__AssessmentDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Reference to related assessment definition.

### AssessmentStatus

- **Field API Name:** `ssot__AssessmentStatus__c`
- **Data Type:** TEXT
- **Description:** The current status of the assessment. For example, In Progress, Completed.

### AssessmentTaskName

- **Field API Name:** `ssot__AssessmentTaskName__c`
- **Data Type:** TEXT
- **Description:** Name of the assessment task.

### AssessmentType

- **Field API Name:** `ssot__AssessmentType__c`
- **Data Type:** TEXT
- **Description:** The type of the assessment. For example, deposit account, Needs Analysis.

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

### EffectiveDateTime

- **Field API Name:** `ssot__EffectiveDateTime__c`
- **Data Type:** DATETIME
- **Description:** Effective Start Date of the assessment.

### ExpirationDateTime

- **Field API Name:** `ssot__ExpirationDateTime__c`
- **Data Type:** DATETIME
- **Description:** Expiration Date of the assessment.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Assessment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AssessmentContextId

- **Field API Name:** `KQ_AssessmentContextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentContextId

### KQ_AssessmentDefinitionId

- **Field API Name:** `KQ_AssessmentDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentDefinitionId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentAssessmentId

- **Field API Name:** `KQ_ParentAssessmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentAssessmentId

### KQ_SubjectId

- **Field API Name:** `KQ_SubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubjectId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the assessment.

### ParentAssessmentId

- **Field API Name:** `ssot__ParentAssessmentId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related assessment.

### Score

- **Field API Name:** `ssot__Score__c`
- **Data Type:** DOUBLE
- **Description:** The calculated score for an assessment.

### SubjectId

- **Field API Name:** `ssot__SubjectId__c`
- **Data Type:** TEXT
- **Description:** Reference to the subject of the assessment . For example, PartyProfile, Account or AccountrelatedContact.

### SubjectObjectName

- **Field API Name:** `ssot__SubjectObjectName__c`
- **Data Type:** TEXT
- **Description:** Name of the subject object. For example, PartyProfile, Account or AccountContact.
