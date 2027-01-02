---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d238944e4380eb443e005799966cf020dc16f0dd44c6604df02919e7ca52c124
title: Engagement Channel Participant DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementchannelparticipantdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchannelparticipantdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85608d92bba768011ce2afddb3516d489d7c7d0e3855a7048a822d16397a7041
products:
  - Data 360
---
# Engagement Channel Participant DMO

A participant in a channel engagement, such as an attendee of a meeting or a party in a conversation.

## Object Properties

**Object API Name:** `ssot__EngagementChannelParticipant__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EngagementParticipantAppRoleId** has a FOREIGNKEY relationship with the [Engagement Participant App Role DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementparticipantapproledmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ConversationId** has a FOREIGNKEY relationship with the [Conversation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-conversationdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Bot DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-botdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ChannelEngagementId** has a FOREIGNKEY relationship with the [Channel Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-channelengagementdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChannelEngagementId](#channelengagementid)
- [ContactPointId](#contactpointid)
- [ContactPointObject](#contactpointobject)
- [ConversationId](#conversationid)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EngagementChannelId](#engagementchannelid)
- [EngagementParticipantAppRoleId](#engagementparticipantapproleid)
- [EngagementParticipantRole](#engagementparticipantrole)
- [ExternalRecordId](#externalrecordid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [isMessageEchoDisabled](#ismessageechodisabled)
- [IsOrganizer](#isorganizer)
- [JoinedDateTime](#joineddatetime)
- [KQ_ChannelEngagementId](#kq_channelengagementid)
- [KQ_ConversationId](#kq_conversationid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_EngagementParticipantAppRoleId](#kq_engagementparticipantapproleid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_ParticipantId](#kq_participantid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LastSyncedDateTime](#lastsynceddatetime)
- [LeftDateTime](#leftdatetime)
- [MessagingSessionId](#messagingsessionid)
- [NotificationDelaySecondsQuantity](#notificationdelaysecondsquantity)
- [ParticipantDisplayName](#participantdisplayname)
- [ParticipantId](#participantid)
- [ParticipantObject](#participantobject)
- [ParticipantResponse](#participantresponse)
- [ParticipantType](#participanttype)
- [SystemModstamp](#systemmodstamp)
- [VoiceCallId](#voicecallid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** How the party want to interact with your enterprise. For example, have multiple billing or service accounts, can be hierarchical in nature and normally one particular business unit within the company owns the account.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChannelEngagementId

- **Field API Name:** `ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the channel engagement associated with the participant.

### ContactPointId

- **Field API Name:** `ssot__ContactPointId__c`
- **Data Type:** TEXT
- **Description:** An phone number, WhatsApp account or other mode of communication that an Individual can use when participating in a conversation.

### ContactPointObject

- **Field API Name:** `ssot__ContactPointObject__c`
- **Data Type:** TEXT
- **Description:** The domain object name of the contact point record.

### ConversationId

- **Field API Name:** `ssot__ConversationId__c`
- **Data Type:** TEXT
- **Description:** Bi-directional communication that involves two or more participants. It may be uni-channel or omni-channel, involving voice calls, messaging or other forms of communication.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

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
- **Description:** The description about the account that participated in the interaction.

### EngagementChannelId

- **Field API Name:** `ssot__EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** The engagement channel type used by participants.

### EngagementParticipantAppRoleId

- **Field API Name:** `ssot__EngagementParticipantAppRoleId__c`
- **Data Type:** TEXT
- **Description:** An person who participates in Conversations, uniquely identified by the an external App in which they are defined, their user ID in that app, and role in that app. Example: Agent role for the user 1234 in the Meta app.

### EngagementParticipantRole

- **Field API Name:** `ssot__EngagementParticipantRole__c`
- **Data Type:** TEXT
- **Description:** The role of this participant in a conversation or engagement, such as Agent, End User, or Supervisor.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** The corresponding record Id from an external data source system.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EngagementChannelParticipant record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### isMessageEchoDisabled

- **Field API Name:** `ssot__isMessageEchoDisabled__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is message echo disabled.

### IsOrganizer

- **Field API Name:** `ssot__IsOrganizer__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the participant is the interaction organizer.

### JoinedDateTime

- **Field API Name:** `ssot__JoinedDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the participant joined the Conversation.

### KQ_ChannelEngagementId

- **Field API Name:** `KQ_ChannelEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChannelEngagementId

### KQ_ConversationId

- **Field API Name:** `KQ_ConversationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConversationId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_EngagementParticipantAppRoleId

- **Field API Name:** `KQ_EngagementParticipantAppRoleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementParticipantAppRoleId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### LastSyncedDateTime

- **Field API Name:** `LastSyncedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the channel engagement participant was last synchronized from an external source.

### LeftDateTime

- **Field API Name:** `ssot__LeftDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the participant left the conversation.

### MessagingSessionId

- **Field API Name:** `ssot__MessagingSessionId__c`
- **Data Type:** TEXT
- **Description:** Communication between people on the internet that's  primarily text-based. It may include graphics but is not a voice call.

### NotificationDelaySecondsQuantity

- **Field API Name:** `ssot__NotificationDelaySecondsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### ParticipantDisplayName

- **Field API Name:** `ssot__ParticipantDisplayName__c`
- **Data Type:** TEXT
- **Description:** The participants name as shown to other members of the conversation.

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** A person or Bot who participated in a Conversation.

### ParticipantObject

- **Field API Name:** `ssot__ParticipantObject__c`
- **Data Type:** TEXT
- **Description:** Stores the name of the entity that the ParticipantID refers to. For example, if the ParticipantId exists on the Lead object, ParticipantObject=Lead.

### ParticipantResponse

- **Field API Name:** `ssot__ParticipantResponse__c`
- **Data Type:** TEXT
- **Description:** The response of the participant to the engagement. For example, Accepted, Declined, or Awaiting Response.

### ParticipantType

- **Field API Name:** `ssot__ParticipantType__c`
- **Data Type:** TEXT
- **Description:** The type of the participant, such as Internal or External.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified by a user or by an automated process.

### VoiceCallId

- **Field API Name:** `ssot__VoiceCallId__c`
- **Data Type:** TEXT
- **Description:** Voice communication over a telephone network. It includes both human-to-human communication, and audio messages sent to humans via the phone network.
