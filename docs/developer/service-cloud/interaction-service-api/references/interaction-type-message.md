---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24dac43a9e47339066f9ee93ed368522f74e50689f58d46c00af9bb921cc8934
title: Message Interaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/interaction-service-api/references/interaction-type-message.md
canonical_url: https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/interaction-type-message.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53a40846fe3f9a19a900f6ad0a8853777e58d699feb40b37c828fd3cbced2407
products:
  - Service Cloud
---
# Message Interaction

Sends a `Message` interaction event from the client side to Salesforce when an end user sends a message.

This API applies to the following products:

- Bring Your Own Channel for CCaaS
- Bring Your Own Channel for Messaging

This API is available in version 61.0 and later.

The Message interaction displays inbound messages in the Service Console. When an end user sends a message, call the Interactions API to notify Salesforce of the event.

If a conversation corresponding to the passed-in conversation channel address identifier and end user client identifier exists, the interaction is associated with the conversation and the existing `conversationIdentifier` value is returned. If a conversation corresponding to the passed-in conversation channel address identifier and end user client identifier doesn’t exist, a conversation is created, a `MessagingSession` record is created, a `MessagingEndUser` record is created, and a new `conversationIdentifier` value is returned.

A `workItemId` value is also returned. The `workItemId` represents the ID of the new or existing MessagingSession record that's associated with the conversation.

For Bring You Own Channel for CCaaS, message routing is handled based on how it's configured:

- If message routing is Salesforce-owned and routing is Omni-Flow based (Routing Type is Omni-Flow), the specified Omni-Channel flow definition is used to route inbound messages and file attachments to the next available rep or queue. If routing fails, Salesforce uses the specified fallback queue.
- If message routing is Salesforce-owned and routing is queue-based (Routing Type is Omni-Queue), the specified queue is used to route inbound messages and file attachments.
- If message routing is handled by the partner system, subscribe to the Pub/Sub API to listen to the `routingRequested` event.

The rep accepts the inbound messaging call and returns an outbound message to the end user.

## URI

`v1/interactions`

## HTTP Method

POST

## Headers

{% include "../../shared/byo/interaction-service-header-multipart-form-data.md" %}

### Sample Header

```
-H $'Authorization: Bearer 00DSG000009SWby!...LN8XxeRIxGe' \
-H "content-type: multipart/form-data" \
-H "OrgId: 00DSG000009SWby" \
-H "AuthorizationContext: Partner1_ChannelDefinition1" \
-H "RequestId: a1b23c45-c06a-4784-c96c-cb95d3321bda" \
```

## Parameters

| Property Name                       | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Required |
| :---------------------------------- | :------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------- |
| to                                  | string  | The channel address identifier. This is the globally unique ID for the conversation channel (`MessagingChannel.ChannelAddressIdentifier`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Yes      |
| from                                | string  | The end user client identifier. This value comes from the partner system and can be up to 240 characters long.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Yes      |
| interactions                        | array   | A list of interactions that are initiated by a messaging or voice rep or end user.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Yes      |
| interactions.timestamp              | boolean | The date and time when the interaction was received by the Salesforce server.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Yes      |
| interactions.interactionType        | string  | The type of interaction. Possible values include: <br>- **EntryInteraction** to represent the type of interaction, such as an inbound message, a message sent failure, or a typing start or stop indicator. <br>- **AttachmentInteraction** to represent a file attachment that comes within the inbound messaging request.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Yes      |
| interactions.payload                | array   | The interaction payload.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Yes      |
| interactions.payload.id             | string  | The unique ID for the interaction.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Yes      |
| interaction.payload.entryType       | string  | The conversation entry type. Set this value to **Message**.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Yes      |
| interaction.payload.abstractMessage | object  | The message details. This object only applies if entryType is set to **Message**. Set `messageType` to **StaticContentMessage**. The `id` represents the unique ID for the interaction and must match the `interactions.payload.id` value in this payload. Set `staticContent.formatType` to **Text**, which represents the type of value to be formatted. The `staticContent.text` value represents the content of the message.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Yes      |
| routingAttributes                   | object  | An optional object containing custom data to use for routing the conversation. This data helps Salesforce direct the conversation to the most appropriate rep or queue. How you use this parameter depends on your channel type. <br>For Bring Your Own Channel for Messaging: <br>- If you [add support for custom parameters](https://developer.salesforce.com/docs/service/messaging-partner/guide/add-custom-objects.html) and the messaging end user sends the first message, set `routingAttributes` to a `key-value` pair, where `key` is set to the channel variable name in the parameter mapping, and `value` is set to the value of the custom parameter in Salesforce. This creates a direct map between a variable in your channel and a field in Salesforce. The value length must be less than or equal to the Maximum Length that the Salesforce admin set for the custom parameter in Messaging Settings.<br>- If your implementation uses proactive messaging where an AI agent sends the first message, set `routingAttributes` in the [`/conversation` API](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-conversation.md). <br>If conversation routing is partner-owned for Bring Your Own Channel for CCaaS and you add support for custom parameters, use the [`/route` API](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-route.md) to configure the routing attributes instead. | No       |

## Example

### Request

```json
{
  "to": "a12bc345-1303-44c2-866c-f30d546b58de",
  "from": "end-user-0001",
  "routingAttributes": {
    "input_OrderNumber" : "SAR21jac17emi14"
  },
  "interactions": [{
    "timestamp": 2542004100250,
    "interactionType": "EntryInteraction",
    "payload": {
      "id": "8432240c-81c7-492c-baf4-2e4cf0995610",
      "entryType": "Message",
      "abstractMessage": {
        "messageType": "StaticContentMessage",
        "id": "8432240c-81c7-492c-baf4-2e4cf0995610",
        "staticContent": {
          "formatType": "Text",
          "text": "Hello."
        }
      }
    }
  }]
}
```

## See Also

- _GitHub:_ [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
- [Pub\/Sub API](https://developer.salesforce.com/docs/platform/pub-sub-api/overview)
- _Bring Your Own Channel for CCaaS:_ [Add Support for Custom Objects](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-custom-objects)
