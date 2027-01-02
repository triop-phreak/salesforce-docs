---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8949b2685eb3e533bdea27185ac4b0a943da845651e43fa6bbba215105a9597
title: AgentWorkConversationalData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-agentworkconversationaldata.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agentworkconversationaldata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74e8274d0b2dc1aa77c5761d0c1ab877645c779be50816b8a7da9c3573c3e57e
products:
  - Salesforce Platform
---

# AgentWorkConversationalData

Stores conversation data for agent work sessions, such as agent interactions, transfer information, and operational metrics.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- You must have the Agentforce Contact Center Admin (Salesforce Voice) permission set enabled in your org.

## Fields

### AgentChannelRecordingId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Identifier for the recording associated with the agent channel conversation.

This field is a relationship field.
- **Relationship name:** AgentChannelRecording
- **Relationship type:** relationship
- **Refers to:** [VoiceCallRecording](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallrecording.html)

### AgentConnectDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp for when the agent connected to the conversation.

### AgentCustomerMergeTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp when the service rep and customer conversations are merged after consultation.

### AgentDisconnectDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp for when the agent disconnected from the conversation.

### AgentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of an agent or a rep involved in the conversation.

This field is a polymorphic relationship field.
- **Relationship name:** Agent
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), ExternalConversationBotDef, [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html), [AiAgent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiagent.html)

### AgentType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Type of agent handling the conversation.
- **Possible values:**
  - **ExternalBot** — ExternalBot
  - **Human** — Human
  - **InternalBot** — InternalBot

### AgentWorkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the `AgentWork` record associated with the conversational data.

This field is a relationship field.
- **Relationship name:** AgentWork
- **Relationship type:** relationship
- **Refers to:** [AgentWork](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agentwork.html)

### AverageJitter

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Average inter-arrival jitter of RTP packets on the agent leg over the entire call duration, measured in milliseconds. Higher values indicate inconsistent packet timing, which can cause audio choppiness. This field is available in API version 68.0 and later, and only in Salesforce Voice (Native Telephony).

### AveragePacketLoss

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Average percentage of RTP packets lost on the agent leg over the entire call duration. Higher values indicate sustained network degradation, which can cause audio gaps. This field is available in API version 68.0 and later, and only in Salesforce Voice (Native Telephony).

### ChannelSessionRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Identifier of the channel session for the conversation.

This field is a relationship field.
- **Relationship name:** ChannelSessionRecord
- **Relationship type:** relationship
- **Refers to:** [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html)

### LongestPauseDuration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Duration of the longest pause during the conversation, measured in seconds.

### MaximumJitter

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Maximum inter-arrival jitter of RTP packets on the agent leg, measured in milliseconds over rolling 5-second windows. Captures sudden, temporary timing spikes that cause brief audio choppiness, even if the overall call average appears stable. This field is available in API version 68.0 and later, and only in Salesforce Voice (Native Telephony).

### MaximumPacketLoss

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** Maximum percentage of RTP packets lost on the agent leg, measured over rolling 5-second windows. Captures sharp bursts of packet loss that call-wide averages can mask. This field is available in API version 68.0 and later, and only in Salesforce Voice (Native Telephony).

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the agent work conversational data record.

### NextAgentWorkConvId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the next record in a sequence of conversations.

This field is a relationship field.
- **Relationship name:** NextAgentWorkConv
- **Relationship type:** relationship
- **Refers to:** [AgentWorkConversationalData](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agentworkconversationaldata.html)

### OwnershipEndDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp for when ownership of the conversation ended.

### OwnershipStartDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp for when ownership of this conversation started.

### PauseCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of times the conversation was paused.

### PrevAgentWorkConvId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the previous record in a sequence of conversations.

This field is a relationship field.
- **Relationship name:** PrevAgentWorkConv
- **Relationship type:** relationship
- **Refers to:** [AgentWorkConversationalData](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-agentworkconversationaldata.html)

### QualityScore

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Value of the Mean Opinion Score (MOS) that measures voice call quality.

### TotalPauseDuration

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total duration of all pauses during the conversation, measured in seconds.

### TransferType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Type of transfer for the conversation.
- **Possible values:**
  - **Cold** — Cold
  - **Warm** — Warm

