---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fece2839f166011abc28e3c22851aa926b53c17f572fcdd3e78261c26d668e61
title: Survey Invitation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-surveyinvitationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-surveyinvitationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0823b57e948bc70c48f027a2e530beb50a152a82fbb72c9a5771a9c9d59f47f3
products:
  - Data 360
---
# Survey Invitation DMO

## Object Properties

**Object API Name:** `ssot__SurveyInvitation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.


## Fields

- [CanGuestUserRespond](#canguestuserrespond)
- [CanParticipantAccessResponse](#canparticipantaccessresponse)
- [CanParticipantRespondAnonymously](#canparticipantrespondanonymously)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvitationLink](#invitationlink)
- [InviteExpiryDateTime](#inviteexpirydatetime)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [SurveyId](#surveyid)
- [SurveyResponseStatus](#surveyresponsestatus)

### CanGuestUserRespond

- **Field API Name:** `ssot__CanGuestUserRespond__c`
- **Data Type:** TEXT
- **Description:** Indicates whether participants who don’t have a Salesforce account can complete the survey (true) or not (false).

### CanParticipantAccessResponse

- **Field API Name:** `ssot__CanParticipantAccessResponse__c`
- **Data Type:** TEXT
- **Description:** Indicates whether a participant can access their response (true) or not (false).

### CanParticipantRespondAnonymously

- **Field API Name:** `ssot__CanParticipantRespondAnonymously__c`
- **Data Type:** TEXT
- **Description:** Indicates whether participants can complete the survey anonymously (true) or not (false).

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
- **Description:** Description of the Survey Invitation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SurveyInvitation record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvitationLink

- **Field API Name:** `ssot__InvitationLink__c`
- **Data Type:** TEXT
- **Description:** The URL to the survey that's  sent to participants. To query on this field, you need access to the associated Survey record.

### InviteExpiryDateTime

- **Field API Name:** `ssot__InviteExpiryDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time that the survey invitation expires.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the survey invitation that appears in the UI.

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** The ID of the participant if the participant is a Salesforce contact, user, or lead.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** Partcipant Objects are Contact, Lead and User.

### SurveyId

- **Field API Name:** `ssot__SurveyId__c`
- **Data Type:** TEXT
- **Description:** The ID of the survey that’s sent in the invitation.

### SurveyResponseStatus

- **Field API Name:** `ssot__SurveyResponseStatus__c`
- **Data Type:** TEXT
- **Description:** The status of a participant’s response to the survey that’s associated with the survey invitation. Possible values include: - NotStarted — For an invitation with a ParticipantID, it means that the recipient hasn’t opened the survey. For an invitation without the ParticipantID, it means that none of the recipients opened the survey. - Started — For an invitation with a ParticipantID, it means that the recipient opened the survey. For an invitation without the ParticipantID, it means that the survey was opened by at least one recipient. - Paused — For an invitation with a ParticipantID, it means that the recipient has paused the survey. For an invitation without the ParticipantID, it means that the survey was paused by any one of the recipients. Paused isn't available for invitations in which either OptionsAllowParticipantAccessTheirResponse or OptionsCollectAnonymousResponse is true. - PartiallyCompleted— For an invitation with a ParticipantID field, it means that the recipient has partially completed the survey. For an invitation without the ParticipantID field, it means that at least one recipient partially completed the survey.  - Completed — For an invitation with a ParticipantID, it means that the recipient has submitted the survey. For an invitation without the ParticipantID, it means that the invitation was submitted by at least one recipient. Maximum size is 15 characters.
