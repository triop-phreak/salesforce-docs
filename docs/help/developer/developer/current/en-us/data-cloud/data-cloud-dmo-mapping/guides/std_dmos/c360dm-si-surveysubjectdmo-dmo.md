---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fc6ebc5f0987c0d5d9a12b5cb0faef13b2a391582e2561104b048eeffabda29
title: Survey Subject DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveysubjectdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveysubjectdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 640970c3408a9bc8fd8bf93a2f81440a9e9534738cc8c2edf4d89686c4435908
products:
  - Data 360
---
# Survey Subject DMO

## Object Properties

**Object API Name:** `ssot__SurveySubject__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SurveyId** has a FOREIGNKEY relationship with the [Survey DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveydmo-dmo.md) `Id` field.
- **SurveyParentId** has a FOREIGNKEY relationship with the [Survey Invitation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyinvitationdmo-dmo.md) `Id` field.
- **SurveySubjectId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SurveyId](#kq_surveyid)
- [KQ_SurveyParentId](#kq_surveyparentid)
- [KQ_SurveySubjectId](#kq_surveysubjectid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [SurveyId](#surveyid)
- [SurveyParentId](#surveyparentid)
- [SurveyParentObject](#surveyparentobject)
- [SurveySubjectId](#surveysubjectid)
- [SurveySubjectObject](#surveysubjectobject)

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Survey Subject.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SurveySubject record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SurveyId

- **Field API Name:** `KQ_SurveyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyId

### KQ_SurveyParentId

- **Field API Name:** `KQ_SurveyParentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyParentId

### KQ_SurveySubjectId

- **Field API Name:** `KQ_SurveySubjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveySubjectId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the SurveySubject record.

### SurveyId

- **Field API Name:** `ssot__SurveyId__c`
- **Data Type:** TEXT
- **Description:** Unique identifier of the survey that’s associated with the record that’s represented bySubjectId.

### SurveyParentId

- **Field API Name:** `ssot__SurveyParentId__c`
- **Data Type:** TEXT
- **Description:** Unique identifier of the SurveyInvitation object or SurveyResponse object that is associated with this survey-object relationship. This is a One to One (1:1) relationship field. SurveySubjects is the relationship name and Survey Invitation is the referenced object. Maximum size is 15 characters.

### SurveyParentObject

- **Field API Name:** `ssot__SurveyParentObject__c`
- **Data Type:** TEXT
- **Description:** List of objects which is the parent for Survey For example, SurveyInvitation, SurveyResponse.

### SurveySubjectId

- **Field API Name:** `ssot__SurveySubjectId__c`
- **Data Type:** TEXT
- **Description:** The ID of the object that’s associated with the survey. This is a One to One (1:1) relationship field. SurveySubjects is the relationship name and Account Contact is the referenced object. Maximum size is 15 characters.

### SurveySubjectObject

- **Field API Name:** `ssot__SurveySubjectObject__c`
- **Data Type:** TEXT
- **Description:** Object that the survey is associated with. Possible values are: - Account - Asset - Banker - BranchUnit - BranchUnitBusinessMember - BranchUnitCustomer - BusinessLicenseApplication - BusinessMilestone - Campaign - CareProgram - Case - Claim - ClaimParticipant - Contact - Employee - Event - Incident - IndividualApplication - InsurancePolicy - InsurancePolicyParticipant - Lead - LearningItemSubmission - LiveChatTranscript - LoyaltyProgram - LoyaltyProgramMember - LoyaltyProgramPartner - MaterialityStakeholder - MessagingSession - Opportunity - Order - PersonalLifeEvent - Producer - Product2 - Promotion - RebateProgram - RetailStore - ServiceAppointment - ServiceResource - Solution - Task - TransactionJournal - User - VideoCall - Visit - VoiceCall - VolunteerProject - WorkOrder - Custom Objects
