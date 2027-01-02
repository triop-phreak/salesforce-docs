---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1525298638be0134c63cd872486008a9bddf808302bb3bb91526ca44fde0b6a2
title: Survey Response DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveyresponsedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyresponsedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a701c9769345c649efa0fb972db09c96edf5978acbd8f18a7c9b0bdeaa9d4f6
products:
  - Data 360
---
# Survey Response DMO

## Object Properties

**Object API Name:** `ssot__SurveyResponse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SurveyVersionId** has a FOREIGNKEY relationship with the [Survey Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyversiondmo-dmo.md) `Id` field.
- **SubmitterId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **SurveyInvitationId** has a FOREIGNKEY relationship with the [Survey Invitation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyinvitationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CompletionDateTime](#completiondatetime)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SubmitterId](#kq_submitterid)
- [KQ_SurveyInvitationId](#kq_surveyinvitationid)
- [KQ_SurveyVersionId](#kq_surveyversionid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [SubmitterId](#submitterid)
- [SubmitterObject](#submitterobject)
- [SurveyInvitationId](#surveyinvitationid)
- [SurveyResponseStatus](#surveyresponsestatus)
- [SurveyVersionId](#surveyversionid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CompletionDateTime

- **Field API Name:** `ssot__CompletionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time that the participant completed the survey.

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
- **Description:** Description of the Survey Response.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SurveyResponse record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubmitterId

- **Field API Name:** `KQ_SubmitterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubmitterId

### KQ_SurveyInvitationId

- **Field API Name:** `KQ_SurveyInvitationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyInvitationId

### KQ_SurveyVersionId

- **Field API Name:** `KQ_SurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SurveyVersionId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the participant.

### SubmitterId

- **Field API Name:** `ssot__SubmitterId__c`
- **Data Type:** TEXT
- **Description:** The ID of the Salesforce user, contact, or lead who completed the survey.

### SubmitterObject

- **Field API Name:** `ssot__SubmitterObject__c`
- **Data Type:** TEXT
- **Description:** List of the objects that's  a Submitter. For example, Contact, Lead, User.

### SurveyInvitationId

- **Field API Name:** `ssot__SurveyInvitationId__c`
- **Data Type:** TEXT
- **Description:** The ID of the SurveyInvitation object that’s associated with this response. This is a One to One (1:1) relationship field. SurveyResponses is the relationship name and Survey Invitation is the referenced object. Maximum size is 15 characters.

### SurveyResponseStatus

- **Field API Name:** `ssot__SurveyResponseStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the survey. Possible values include: - NotStarted — The participant hasn't opened the survey. - Started — The participant has opened the survey. - Paused — The participant has paused the survey. Paused isn't available for invitations in which either OptionsAllowParticipantAccessTheirResponse or OptionsCollectAnonymousResponse is true. - PartiallyCompleted — The participant has partially completed the survey. - Completed — The participant has completed the survey. Maximum size is 15 characters.

### SurveyVersionId

- **Field API Name:** `ssot__SurveyVersionId__c`
- **Data Type:** TEXT
- **Description:** The ID of the version of the survey that the participant completed.
