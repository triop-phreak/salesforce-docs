---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fef8b466ce354a9d413e3f7b14b06b68968b836afa52c61cb543dcb70bd5701a
title: Survey Question Score DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveyquestionscoredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyquestionscoredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 807b5c83073e2ae58b8d7f41a3be94ef4a51fba9c4eaaea00112147e32ccfd94
products:
  - Data 360
---
# Survey Question Score DMO

SurveyQuestionScore stores pre-aggregated scores and counts (score, response count, skip count, score type) per survey question and invitation. It’s used so reporting and analytics can use these aggregates instead of recomputing from raw question responses.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SurveyQuestionScore_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SurveyQuestionId** has a FOREIGNKEY relationship with the [Survey Question DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyquestiondmo-dmo.md) `Id` field.
- **SurveyVersionId** has a FOREIGNKEY relationship with the [Survey Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyversiondmo-dmo.md) `Id` field.
- **SurveyId** has a FOREIGNKEY relationship with the [Survey DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveydmo-dmo.md) `Id` field.
- **SurveyInvitationId** has a FOREIGNKEY relationship with the [Survey Invitation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyinvitationdmo-dmo.md) `Id` field.
- **SurveyQuestionChoiceId** has a FOREIGNKEY relationship with the [Survey Question Choice DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyquestionchoicedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [CumulativeScoreNbr](#cumulativescorenbr)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SurveyId](#kq_surveyid)
- [KQ_SurveyInvitationId](#kq_surveyinvitationid)
- [KQ_SurveyQuestionChoiceId](#kq_surveyquestionchoiceid)
- [KQ_SurveyQuestionId](#kq_surveyquestionid)
- [KQ_SurveyVersionId](#kq_surveyversionid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [QuestionDeveloperName](#questiondevelopername)
- [QuestionName](#questionname)
- [QuestionScoreType](#questionscoretype)
- [QuestionSkippedCount](#questionskippedcount)
- [ResponseCount](#responsecount)
- [ResponseDateTime](#responsedatetime)
- [ResponseValueNbr](#responsevaluenbr)
- [ScoreName](#scorename)
- [ScoreNbr](#scorenbr)
- [SurveyId](#surveyid)
- [SurveyInvitationId](#surveyinvitationid)
- [SurveyQuestionChoiceId](#surveyquestionchoiceid)
- [SurveyQuestionId](#surveyquestionid)
- [SurveyVersionId](#surveyversionid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created this record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### CumulativeScoreNbr

- **Field API Name:** `CumulativeScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The cumulative score value.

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
- **Description:** Required. A unique, system-generated identifier for this SurveyQuestionScore record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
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

### KQ_SurveyInvitationId

- **Field API Name:** `KQ_SurveyInvitationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyInvitationId

### KQ_SurveyQuestionChoiceId

- **Field API Name:** `KQ_SurveyQuestionChoiceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyQuestionChoiceId

### KQ_SurveyQuestionId

- **Field API Name:** `KQ_SurveyQuestionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyQuestionId

### KQ_SurveyVersionId

- **Field API Name:** `KQ_SurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyVersionId

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### QuestionDeveloperName

- **Field API Name:** `QuestionDeveloperName__c`
- **Data Type:** TEXT
- **Description:** The developer name of the question.

### QuestionName

- **Field API Name:** `QuestionName__c`
- **Data Type:** TEXT
- **Description:** The name of the question.

### QuestionScoreType

- **Field API Name:** `QuestionScoreType__c`
- **Data Type:** TEXT
- **Description:** The type of question score.

### QuestionSkippedCount

- **Field API Name:** `QuestionSkippedCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of times the question was skipped.

### ResponseCount

- **Field API Name:** `ResponseCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of responses.

### ResponseDateTime

- **Field API Name:** `ResponseDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the response.

### ResponseValueNbr

- **Field API Name:** `ResponseValueNbr__c`
- **Data Type:** DOUBLE
- **Description:** The response value.

### ScoreName

- **Field API Name:** `ScoreName__c`
- **Data Type:** TEXT
- **Description:** The name of the score.

### ScoreNbr

- **Field API Name:** `ScoreNbr__c`
- **Data Type:** DOUBLE
- **Description:** The score value.

### SurveyId

- **Field API Name:** `SurveyId__c`
- **Data Type:** TEXT
- **Description:** The ID of the survey.

### SurveyInvitationId

- **Field API Name:** `SurveyInvitationId__c`
- **Data Type:** TEXT
- **Description:** The ID of the survey invitation.

### SurveyQuestionChoiceId

- **Field API Name:** `SurveyQuestionChoiceId__c`
- **Data Type:** TEXT
- **Description:** The ID of the survey question choice.

### SurveyQuestionId

- **Field API Name:** `SurveyQuestionId__c`
- **Data Type:** TEXT
- **Description:** The ID of the survey question.

### SurveyVersionId

- **Field API Name:** `SurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** The ID of the survey version.
