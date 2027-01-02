---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77d293ccb779fa66198c0c0a0d7e6dcc8ad72ff0070ede12fdd16fd543975697
title: Application Review Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicationreviewparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationreviewparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02fb256b835b49788f0cec89b64a4098889de253964d27efc2cb44e982e0c789
products:
  - Data 360
---
# Application Review Participant DMO

## Object Properties

**Object API Name:** `ssot__ApplicationReviewParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ApplicationReviewId** has a FOREIGNKEY relationship with the [Application Review DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationreviewdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [ApplicationReviewId](#applicationreviewid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_ApplicationReviewId](#kq_applicationreviewid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [Name](#name)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [ParticipantRole](#participantrole)

### ApplicationReviewId

- **Field API Name:** `ssot__ApplicationReviewId__c`
- **Data Type:** TEXT
- **Description:** The Application Review associated with the participant record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** The comments provided by the participant.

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
- **Description:** Required. A unique, system-generated identifier for this ApplicationReviewParticipant record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies whether the participant's association with the Application Review is active (true) or not (false).

### KQ_ApplicationReviewId

- **Field API Name:** `KQ_ApplicationReviewId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationReviewId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Application Review participant record.

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** The participant associated with the Application Review participant record.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** The name of the participant object. For example, User, UserGroup.

### ParticipantRole

- **Field API Name:** `ssot__ParticipantRole__c`
- **Data Type:** TEXT
- **Description:** The participant role associated with the Application Review participant record.
