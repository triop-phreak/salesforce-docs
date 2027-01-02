---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9ecf8a36d8cb571ceac66ddda41d49c74e25795d2dfb80ccb2fede6186b0798
title: ConversationEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-object-model/references/messaging-object-model-conversationentry.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-object-model/references/messaging-object-model-conversationEntry/messaging-object-model-conversationentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3e282ab889cd638ed97e98323a165ab5cd7e0967016cea254a4e5fab415b60d
products:
  - Digital Engagement
---
# ConversationEntry

Represents a message or an event in the messaging history between an agent or bot and an end user.

## Fields

| Field                  | Details                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| :--------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| identifier             | **Type**<br>Reference<br><br>**Description**<br>The ID of the entry, replicated from entryPayload.<br><br>**Relationship Type**<br>Lookup<br><br>**Refer To**<br>ConversationEntry                                                                                                                                                                                                                                                                                                                                                                                                                   |
| conversation_identifer | **Type**<br>Reference<br><br>**Description**<br>The ID of the conversation that's associated with the conversation entries.<br><br>**Relationship Type**<br>Lookup<br><br>**Refer To**<br>Conversation                                                                                                                                                                                                                                                                                                                                                                                               |
| entry_type             | **Type**<br>Text<br><br>**Description**<br>The type of conversation entry, replicated from entryPayload.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| entry_payload          | **Type**<br>Text<br><br>**Description**<br>The JSON serialized entry payload defined by the AbstractEntry schema. See [ConversationEntry Payload Schema](#conversationentry-payload-schema) for the schema file that defines the structure of this field. Possible values are: <br>- MESSAGE<br>- PARTICIPANT_CHANGED<br>- MESSAGE_DELIVERY_FAILED<br>- ROUTING_RESULT<br>- ROUTING_WORK_RESULT<br>- NOTE<br>- FLAG_RAISE<br>- FLAG_LOWER<br>- CLIENT_MENU<br>- END_USER_CONSENT_UPDATED<br>- SESSION_STATUS_CHANGED<br>- CONSULT_CONVERSATION_INFO<br>- SESSION_CONTEXT<br>- SESSION_OWNER_CHANGED. |
| sender                 | **Type**<br>Text<br><br>**Description**<br>The JSON serialized payload with data that contains the participant that sent the message.                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| transcripted_timestamp | **Type**<br>DateTime<br><br>**Description**<br>The date and time when the message was received by the server.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| related_records        | **Type**<br>List<br><br>**Description**<br>The list of Salesforce record IDs which are related to this entry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| client_timestamp       | **Type**<br>DateTime<br><br>**Description**<br>The date and time when the message was sent by the client.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| client_duration        | **Type**<br>Integer<br><br>**Description**<br>The duration (in milliseconds) measured on the client side for a conversation entry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |

## ConversationEntry Payload Schema

Each ConversationEntry record includes a payload field. This field contains structured data representing a single event or message in a conversation, such as a user message, a participant change, or a routing result.

The contents of the payload field vary depending on the type of entry, which is indicated by the entry type field.

Each ConversationEntry record includes:

- Entry type (`entryType`): A string that identifies the type of event or message.
- Entry payload (`entryPayload`): A JSON payload whose structure depends on the entry type.

This setup allows different types of conversation events to be represented flexibly within the same object.

Examples of supported entry types include Message, ParticpantChanged, and RoutingResult.

- Message: Uses the Message schema
- ParticipantChanged: Uses the ParticipantChanged schema
- RoutingResult: Uses the RoutingResult schema

Some entry types may contain subtypes. For example, the Message schema may contain different message formats, such as StaticContentMessage and FormResponseMessage, depending on the content.



Refer to the [conversation-public-components.yaml schema file](https://github.com/salesforce-misc/conversation-public-schemas/blob/main/conversation-public-components.yaml) on GitHub for a list of supported entry types and their descriptions and for guidance on how to interpret the entry payload based on its entry type. Please note, this file may update over time, so if you are noticing payload types that aren’t referenced in your version of the file, make sure to come back to this page and download the new version. Key details about the schema include:

- All payload types extend from the shared base type AbstractEntry.

- Each entry type has its own defined schema with required and optional fields.

## See Also

- [Off-Platform Messaging Objects](https://developer.salesforce.com/docs/service/messaging-object-model/references/messaging-object-model-conversationEntry/messaging-object-model-off-platform-schemas.md)
- [ConversationEntry Schema (Off Platform)](https://developer.salesforce.com/docs/service/messaging-object-model/references/messaging-object-model-conversationEntry/messaging-object-model-conversationentry.html)
- _Object Reference for the Salesforce Platform_: [VoiceCall](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm)
- _Object Reference for the Salesforce Platform_: [MessagingSession](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingsession.htm)
