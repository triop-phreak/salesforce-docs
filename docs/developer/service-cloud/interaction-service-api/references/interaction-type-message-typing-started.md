---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 658e920fcabcf20a43b5cf29c421446872794ee411dcddcecbce7bbb1359fea6
title: Typing Started Indicator Interaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/interaction-service-api/references/interaction-type-message-typing-started.md
canonical_url: https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/interaction-type-message-typing-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59bd1b42ef6958502fc8e08e5f09f2906864b050cdde90daef6f9d4e13c47c54
products:
  - Service Cloud
---
# Typing Started Indicator Interaction

Sends a `TypingStartedIndicator` interaction event from the client side to Salesforce when an end user is typing a message.

This API applies to the following products:

- Bring Your Own Channel for CCaaS
- Bring Your Own Channel for Messaging

This API is available in version 61.0 and later.

The `TypingStartedIndicator` interaction is displayed as a typing icon in the messaging session of the Service Console, indicating to the rep that the end user is typing. As soon as the user starts typing, the “typing started indicator” event is sent to Salesforce, which in turn displays a typing icon in the messaging session.

The BYO demo connector sample implementation in GitHub is configured to check for the “typing started indicator” event when the user starts typing, and then check every five seconds after that. At each check, if the user is still typing, Salesforce displays the typing icon in the messaging session. The sample implementation is also configured to dismiss the typing icon two seconds after it appears. Use the sample implementation to customize the frequency of the checks. You can also customize when the typing icon is dismissed using the [TypingStoppedIndicator](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/interaction-type-message-typing-stopped.md) interaction.

Salesforce doesn’t perform any other actions related to this interaction.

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

| Property Name                 | Type    | Description                                                                                                                                                                                                                                                                                                                 | Required |
| :---------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------- |
| to                            | string  | The channel address identifier. This is the globally unique ID for the conversation channel (`MessagingChannel.ChannelAddressIdentifier`).                                                                                                                                                                                  | Yes      |
| from                          | string  | The end user client identifier. This value comes from the partner system and can be up to 240 characters long.                                                                                                                                                                                                              | Yes      |
| interactions                  | array   | A list of interactions that are initiated by a messaging or voice rep or end user.                                                                                                                                                                                                                                          | Yes      |
| interactions.timestamp        | boolean | The date and time when the interaction was received by the Salesforce server.                                                                                                                                                                                                                                               | Yes      |
| interactions.interactionType  | string  | The type of interaction. Possible values include: <br>- **EntryInteraction** to represent the type of interaction, such as an inbound message, a message sent failure, or a typing start or stop indicator. <br>- **AttachmentInteraction** to represent a file attachment that comes within the inbound messaging request. | Yes      |
| interactions.payload          | array   | The interaction payload.                                                                                                                                                                                                                                                                                                    | Yes      |
| interactions.payload.id       | string  | The unique ID for the interaction.                                                                                                                                                                                                                                                                                          | Yes      |
| interaction.payload.entryType | string  | The conversation entry type. Set this value to **TypingStartedIndicator**.                                                                                                                                                                                                                                                  | Yes      |
| interaction.payload.timestamp | boolean | The date and time when the conversation participant started typing.                                                                                                                                                                                                                                                         | Yes      |

## Example

### Request

```json
{
  "to": "a12bc345-1303-44c2-866c-f30d546b58de",
  "from": "end-user-0001",
  "interactions": [{
    "timestamp": 2542004100250,
    "interactionType": "EntryInteraction",
    "payload": {
      "id": "8432240c-81c7-492c-baf4-2e4cf0995610",
      "entryType": "TypingStartedIndicator",
      "timestamp": 2542004100220
    }
  }]
}
```

## See Also

- _GitHub_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
- _GitHub_: [BYO Demo Connector](https://github.com/salesforce-misc/byo-demo-connector)
