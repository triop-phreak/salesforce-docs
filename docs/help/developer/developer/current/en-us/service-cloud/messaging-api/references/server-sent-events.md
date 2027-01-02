---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f59fef260d8d901ae74d08af84092013cf68da13743f165e11c8fd9d6b52d442
title: Server-Sent Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-api/references/server-sent-events.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-api/references/about/server-sent-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9013523c346b2ca6fd91275bb2f7871a88983da71b8b4ec1a474e3319beb5e1
products:
  - Digital Engagement
---
# Server-Sent Events

The Server-Sent Events endpoint is the interface through which clients establish connections to server-sent events to receive messages and events from the server.

These messages encompass a variety of content, such as messages sent by reps or bots, system events, echoes of end-user messages, participant modifications, and similar events. Once a call is made to the endpoint, the browser keeps the connection open and receives the events from the server.

**note:** In embedded service deployments that use a custom client, your custom client must detect and reestablish dropped connections to the server-sent events endpoint. For example, if a connection fails due to timeout or network issues, a custom client needs defined behavior to attempt to reconnect. The standard Enhanced Chat client automatically handles reconnecting.

## URI

/eventrouter/v1/sse

## HTTP Method

GET

## Headers

### Accept: <media type>

Standard header. The media types that the client can accept from the server. Valid media type is text/event-stream.

### Authorization: Bearer <accessToken>

Standard header. The authorization token, where <accessToken> is the JSON Web Token (JWT) provided by one of the Enhanced Chat access token APIs. Required.

### X-Org-Id: <orgId>

String. The 15-character org ID of the Salesforce org where Enhanced Chat is set up.
Last-Event-Id: <lastEventId>
String. The ID used to help establish connections to server-sent events (SSE) to receive messages and events from the server. Get the lastEventId value when you generate an access token.

## Parameters

| Property Name                                  | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Required |
| ---------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| channelPlatformKey                             | string | Token used to send notifications to this device.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Yes      |
| channelType                                    | string | The channel type. Set this value to “embedded_messaging”                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Yes      |
| channelAddressIdentifier                       |        | The ID of the Messaging Channel record.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Yes      |
| conversationId                                 |        | The UUID of the conversation. The UUID must be in lowercase.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Yes      |
| conversationEntry                              | object | An object representing a conversation entry that’s initiated by a rep, end user, bot, or auto-response.                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |          |
| conversationEntry.senderDisplayName            |        | The display name of the rep, end user, bot, or auto-response that initiated the conversation entry. Possible display names include Guest (for the end user), Agent, and Automated Process (from a Salesforce-generated automated process).                                                                                                                                                                                                                                                                                                                                           |          |
| conversationEntry.identifier                   |        | The ID of the conversation entry.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |          |
| conversationEntry.entryType                    | enum   | The type of conversation entry. Examples of conversation entries include a block of message text, a participant change, a routing action, rep status updates, and a typing status.                                                                                                                                                                                                                                                                                                                                                                                                   |          |
| conversationEntry.entryPayload                 |        | The payload for the conversation entry that the SSE receives.<br/><br/>The payload details depend on the entryType. For example, if entryType is “TypingStoppedIndicator”, then entryPayload includes the ID and timestamp details for the CONVERSATION_TYPING_STOPPED_INDICATOR event.<br/><br/>"{\"entryType\":\"TypingStoppedIndicator\",\"id\":\"60582fd0-d697-43b4-9b39-e014d6d62760\",\"timestamp\":1713391878151}"<br/><br/>See SSE Events Structure for a list of supported SSEs and their sample payloads.                                                                  |          |
| conversationEntry.sender                       |        | The participant who sent the conversation entry and the details associated with the conversation, including the role (role) of the participant that is responsible for the event, such as System, Chatbot, Agent, End User, Router, the app type (appType) used for the conversation, which is always set to "conversation", and the unique subject ID (subject) of the sender participant.<br/><br/> {<br/> &nbsp;&nbsp;"role": "System",<br/> &nbsp;&nbsp;"appType": "conversation",<br/> &nbsp;&nbsp;"subject": "005SB000000AEo5",<br/> &nbsp;&nbsp;"clientIdentifier": ""<br/> } |          |
| conversationEntry.transcriptedTimestamp        |        | The date and time (in UTC) when the conversation entry was received by the Salesforce server.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |          |
| conversationEntry.clientTimestamp              |        | The date and time (in UTC) when the conversation entry was sent by the client.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |          |
| conversationAction                             | object | An object representing a Conversation Action Framework (CAF) action performed on a conversation entry, such as a reaction or feedback submission. Present only when this event carries a conversation action; mutually exclusive with `conversationEntry`.                                                                                                                                                                                                                                                                                                                           | No       |
| conversationAction.conversationEntryIdentifier | string | The UUID of the conversation entry that this action applies to.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Yes      |
| conversationAction.actionId                    | string | Unique identifier (UUID) for this action.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Yes      |
| conversationAction.actionType                  | enum   | The type of conversation action. Currently enabled values are `Reaction`, `Translation`, and `Feedback`. `DeliveryAck`, `ReadAck`, and `Sdr` are defined but not currently emitted. New values may be added in future releases. Your implementation should handle unknown `actionType` values gracefully rather than failing.                                                                                                                                                                                                                                                        | Yes      |
| conversationAction.actionInitiatedAt           | number | Unix epoch timestamp (in milliseconds, UTC) when the action was initiated.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Yes      |
| conversationAction.serverReceivedTimestamp     | number | Unix epoch timestamp (in milliseconds, UTC) when the Salesforce server received the action.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Yes      |
| conversationAction.actionPayload               | string | A JSON-encoded string containing the payload for the action. The structure of this payload varies by `actionType`. See [SSE Events Structure](https://developer.salesforce.com/docs/service/messaging-api/references/about/server-sent-events-structure.md) for supported action types and their sample payloads.                                                                                                                                                                                                                                                                                                                                                 | Yes      |
| conversationAction.performedBy                 | object | The participant who performed the action. Contains `role`, `appType`, `subject`, and `clientIdentifier`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Yes      |

**note:** Each SSE event carries either a `conversationEntry` or a `conversationAction` object, never both. Use whichever key is present — along with its `entryType` or `actionType` discriminator — to determine how to parse the event's payload.

## Sample payload

````json

```json
{
  "channelPlatformKey": "0aeba2ad-ff17-416f-8c70-7b0326220008",
  "channelType": "embedded_messaging",
  "channelAddressIdentifier": "0aeba2ad-ff17-416f-8c70-7b0326220008",
  "conversationId": "e6475bcb-2b98-4abd-b248-150878a3980b",
  "conversationEntry": {
    "senderDisplayName": "Automated Process",
    "identifier": "3dd5edf6-49f1-464b-8d59-f53d8ff18528",
    "entryType": "RoutingResult",
    "entryPayload": "<SSE Structure for Payload Details>",
    "sender": {
      "role": "System",
      "appType": "conversation",
      "subject": "005SB000000AEo5",
      "clientIdentifier": ""
    },
    "transcriptedTimestamp": 1713388120783,
    "clientTimestamp": 1713388120745
  }
}
```
````

````json

```json
{
  "channelPlatformKey": "0aeba2ad-ff17-416f-8c70-7b0326220008",
  "channelType": "embedded_messaging",
  "channelAddressIdentifier": "0aeba2ad-ff17-416f-8c70-7b0326220008",
  "conversationId": "e6475bcb-2b98-4abd-b248-150878a3980b",
  "conversationAction": {
    "conversationEntryIdentifier": "7f7700aa-7ae4-4cf6-b23d-8f5ae11cbf72",
    "actionId": "f7904eb6-5352-4c5e-adf6-5f100572cf5d",
    "actionType": "Reaction",
    "actionInitiatedAt": 1767740596000,
    "serverReceivedTimestamp": 1767740596120,
    "actionPayload": "{<SSE Structure for Payload Details>}",
    "performedBy": {
      "role": "EndUser",
      "appType": "endUser",
      "subject": "con05SB000000AEo5",
      "clientIdentifier": ""
    }
  }
}
```
````

See [SSE Events Structure](https://developer.salesforce.com/docs/service/messaging-api/references/about/server-sent-events-structure.md) for sample payloads by `entryType` and `actionType`.
