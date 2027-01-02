---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef37cf0f7bfd1633ce35093ef37b411e0ecb1de0504e4b20a1d2bbc4cf38d622
title: Messaging Object Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-object-model/guides/messaging-object-model.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7f931d6e0058809aeeda73e84c11a3bd50b5aba81bc7a2c211da6625ab23ab3
products:
  - Digital Engagement
---
# Messaging Object Model

Salesforce Enhanced Messaging lets your customers interact with your business across a variety of channels, including web, mobile, and third-party messaging apps. This document provides an overview of the data model used to store information about Messaging conversations, participants, and message content.

This guide explains how your Messaging data is structured and shows you how to work with it effectively across Salesforce tools and integrations.

![Messaging object model](https://developer.salesforce.com/docs/media/messaging-object-model/messaging_object_model_with_conversation_action.png)

## Understanding Each Messaging Object

### Messaging Session

**Storage Location:** On Platform

**Schema:** [MessagingSession Standard Object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingsession.htm)

A session with a messaging end user that occurs on a Messaging channel. Manage messaging sessions on the Messaging Sessions tab or related list.

### Messaging Channel

**Storage Location:** On Platform

**Schema:** [MessagingChannel Standard Object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingchannel.htm)

**Description:** **Description:** A Messaging Channel represents a communication channel that an end user can use to send a message to an agent. A communication channel can be an SMS number, a Facebook page, or another supported messaging channel.

### Messaging Session Metrics

**Storage Location:** On Platform

**Schema:** [MessaginSessionMetrics Standard Object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingsessionmetrics.htm)

**Description:** Tracks KPIs for enhanced Messaging Sessions, such as average response time and message counts for agents and end users. This object is frequently used in reporting to measure agent responsiveness and engagement.

To learn more, see [Track Your KPIs with More Messaging Session Metrics](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_session_metrics.htm&release=252&type=5)

### Conversation

**Storage Location:** On Platform

**Schema:** [Conversation Standard Object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversation.htm)

**Description:** A conversation is a collection of one or more messaging sessions or voice calls involving a specific messaging user and messaging channel. Despite Conversations being stored on platform, they are not available in standard Salesforce reports. For the most part, messaging admins and developers work with the MessagingSession object rather than the Conversation object.

### Conversation Entry

**Storage Location:** Off Platform

**Schema Link(s):** [ConversationEntry Schema](https://developer.salesforce.com/docs/service/messaging-object-model/references/messaging-object-model-conversationEntry/messaging-object-model-conversationentry.html)

**Description:** A conversation entry represents a message or an event in the messaging history between an agent or bot and an end user.

### Conversation Action

**Storage Location:** Off Platform

**Schema Link(s):** [ConversationAction Schema](https://developer.salesforce.com/docs/service/messaging-object-model/references/messaging-object-model-conversationAction/messaging-object-model-conversationaction.html)

**Description:** A conversation action represents an action performed on a conversation entry, such as a reaction, a translation, a read or delivery acknowledgement, or feedback on a message. A conversation entry can have many conversation actions. Conversation actions are immutable and are deleted along with their conversation entry.

### Messaging End User (MEU)

**Storage Location:** On Platform

**Schema:** [MessagingEndUser Standard Object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingenduser.htm)

**Description:** A single address, such as a phone number or Facebook page, communicating with a single Messaging channel. A customer has an MEU record for each channel that they communicate in. Manage MEUs on the Messaging Users tab or related list.

### Participant

**Storage Location:** On Platform

**Schema:** [Participant Standard Object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_participant.htm)

**Description:** A Participant represents a unique user or bot that engages in messaging conversations. A Participant may take part in multiple conversations over time and is used to track identity across those interactions. For the most part, messaging admins and developers work with the MessagingEndUser object rather than the Participant object.

### Conversation Participant

**Storage Location:** On Platform

**Schema:** [ConversationParticipant Standard Object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationparticipant.htm)

**Description:** A Conversation Participant represents a specific instance of a Participant in a given conversation. It captures details like when the participant joined or left the conversation, and other metadata related to their involvement in that session. For the most part, messaging admins and developers work with the MessagingEndUser object rather than the ConversationParticipant object.

### Related Record

**Storage Location:** Off Platform

**Schema:** RelatedRecord Schema

**Description:** The RelatedRecord object links a ConversationEntry to another record, such as another ConversationEntry, a VoiceCall, or a MessagingSession. While primarily used internally by Salesforce to support conversation flows, this object may be visible if you sync your conversation data with Data Cloud.

## What are On-Platform and Off-Platform Messaging Objects?

The Messaging Object Model diagram includes icons indicating whether each object is stored on platform or off platform. Objects that are stored on platform are part of the standard Salesforce platform, just like other objects you work with in your Salesforce org. Objects that are stored off platform live in a separate, purpose-built database designed to support the scale and performance demands of real-time messaging. How you access conversation data depends on whether the data is stored in objects that are on platform or off platform.

### See Also

- [On-Platform vs. Off-Platform Messaging Objects](https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model-on-off-platform.md)
- [Access Conversation Data](https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model-access-data.md)
- [_Object Reference for the Salesforce Platform_](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm)
