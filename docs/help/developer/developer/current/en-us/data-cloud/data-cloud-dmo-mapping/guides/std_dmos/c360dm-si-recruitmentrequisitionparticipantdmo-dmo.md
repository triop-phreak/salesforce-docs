---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 073ca1d206cd9db86f76fe5cba6df2531d59d7d9aff1d388a78e4dfeb4edc094
title: Recruitment Requisition Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-recruitmentrequisitionparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentrequisitionparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: def334e3637b214c4ac94d82f02d693d99de97a0f7fab13b75b839fbd63b931b
products:
  - Data 360
---
# Recruitment Requisition Participant DMO

## Object Properties

**Object API Name:** `ssot__RecruitmentRequisitionParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParticipantId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RecruitmentRequisitionId** has a FOREIGNKEY relationship with the [Recruitment Requisition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentrequisitiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [KQ_RecruitmentRequisitionId](#kq_recruitmentrequisitionid)
- [Name](#name)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [ParticipantRole](#participantrole)
- [RecruitmentRequisitionId](#recruitmentrequisitionid)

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
- **Description:** Required. A unique, system-generated identifier for this RecruitmentRequisitionParticipant record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies whether the participant's association with the recruitment requisition is active (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### KQ_RecruitmentRequisitionId

- **Field API Name:** `KQ_RecruitmentRequisitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecruitmentRequisitionId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the recruitment requisition participant record.

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** The participant associated with the recruitment requisition participant record.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** name of the participant object For example, user, usergroup.

### ParticipantRole

- **Field API Name:** `ssot__ParticipantRole__c`
- **Data Type:** TEXT
- **Description:** The participant role associated with the recruitment requisition participant record.

### RecruitmentRequisitionId

- **Field API Name:** `ssot__RecruitmentRequisitionId__c`
- **Data Type:** TEXT
- **Description:** The recruitment requisition associated with the recruitment requisition participant record.
