---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9098b96718029a243275e0fcb9e52500e899483fae5985be4dbd1d0aa6f4a4a8
title: Conv Chnl Engmt Summary Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-convchnlengmtsummaryptcpdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-convchnlengmtsummaryptcpdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02869b1fed0507321c864d9cddbc89d5a20b45d7c734d7ed42cc87c4b4daf616
products:
  - Data 360
---
# Conv Chnl Engmt Summary Participant DMO

## Object Properties

**Object API Name:** `ssot__ConvChnlEngmtSummaryPtcp__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ConvChnlEngmtSummaryId** has a FOREIGNKEY relationship with the [Conv Channel Engagement Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-convchannelengagementsummarydmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [ConvChnlEngmtSummaryId](#convchnlengmtsummaryid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_ConvChnlEngmtSummaryId](#kq_convchnlengmtsummaryid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [Name](#name)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [ParticipantRoleText](#participantroletext)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** Comments explaining the summary record.

### ConvChnlEngmtSummaryId

- **Field API Name:** `ssot__ConvChnlEngmtSummaryId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent Conversational Channel Engagement.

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
- **Description:** Required. A unique, system-generated identifier for this ConvChnlEngmtSummaryPtcp record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the participant is active.

### KQ_ConvChnlEngmtSummaryId

- **Field API Name:** `KQ_ConvChnlEngmtSummaryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConvChnlEngmtSummaryId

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
- **Description:** The primary name or label for this ConvChnlEngmtSummaryPtcp record. Maximum size is 255 characters.

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Reference to the participant record.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** Name of the object which is being referred as the participant. For example, user, usergroup, account.

### ParticipantRoleText

- **Field API Name:** `ssot__ParticipantRoleText__c`
- **Data Type:** TEXT
- **Description:** The role played by the particpant.
