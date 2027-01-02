---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fc5dbfee8553c2875a292af241457112e1e4f2e8540042f5d3bca18880dafbf
title: End or Inactivate a Messaging Session
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/interaction-service-api/references/api-messagingsession.md
canonical_url: https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-messagingsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3c04477ae12ade337383025448f69dd18d4dc5794c0c22a1cea2b4223f50947
products:
  - Service Cloud
---
# End or Inactivate a Messaging Session

Ends or suspends a messaging session.

Use this API to end or suspend a messaging session while noting whether the action came from a Messaging End User or your partner system. The End or Inactivate a Messaging Session API doesn’t rely on an End Chat UI component interaction in Salesforce or the session inactivation timeout set by the Salesforce admin in the Messaging Channel. The partner system uses this API to notify Salesforce if a chat has ended or become inactive. The rep can then receive a status notification, start After Conversation Work, if enabled, and move on to the next session or work item.

This API applies to the following products:

- Bring Your Own Channel for CCaaS
- Bring Your Own Channel for Messaging

This API is available in version 65.0 and later.

## URI

`v1/messagingSession`

## HTTP Method

POST

## Headers

{% include "../../shared/byo/interaction-service-header-application-json.md" %}

### Sample Header

```
-H $'Authorization: Bearer 00DSG000009SWby\!...LN8XxeRIxGe' \
-H "content-type: application/json" \
-H "OrgId: 00DSG000009SWby" \
-H "AuthorizationContext: Partner1_ChannelDefinition1" \
-H "RequestId: a1b23c45-c06a-4784-c96c-cb95d3321bda" \
```

## Parameters

| Property Name            | Type   | Description                                                                                                                                     | Required |
| :----------------------- | :----- | :---------------------------------------------------------------------------------------------------------------------------------------------- | :------- |
| channelAddressIdentifier | string | The globally unique ID (GUID) for the conversation channel (`MessagingChannel.ChannelAddressIdentifier`) field. Maximum size is 240 characters. | Yes      |
| endUserClientId          | string | The end user client identifier. This value comes from the partner system and can be up to 240 characters long.                                  | Yes      |
| conversationIdentifier   | string | The unique ID for the conversation channel.                                                                                                     | Yes      |
| sessionId                | string | The messaging session ID.                                                                                                                       | No       |
| operation                | string | Specifies the action to take on the messaging session. Valid values are: <br/>- **End** <br/>- **Inactivate**                                   | Yes      |
| operationBy              | string | Specifies where the operation originated from. Valid values are: <br/>- **EndUser** <br/>- **System**                                           | No       |

## Examples

### Request

```json
{
  "channelAddressIdentifier": "<channelAddressIdentifier>",
  "endUserClientId": "<EndUser>",
  "conversationIdentifier": "<ConversationIdentifier>",
  "operation": "End",
  "operationBy": "<EndUser / System>"
}
```

```json
{
 "channelAddressIdentifier": "<channelAddressIdentifier>",
 "endUserClientId": "<EndUser>",
 "sessionId" : "<messagingSessionId>",
 "conversationIdentifier": "<ConversationIdentifier>",
 "operation": "Inactivate",
 "operationBy": "<EndUser / System>"
}
```

### Response

```json
{
   "success": true
}
```

```json
{
   "success": false,
   "ErrorReason": ACTIVE_CONVERSATION_NOT_FOUND
}
```

If `success` is `false`, `ErrorReason` lists the reason why the Messaging session wasn’t successfully ended or inactivated. Valid values are:

- `ACTIVE_CONVERSATION_NOT_FOUND`
- `END_SESSION_FAILED`
- `INTERNAL_ERROR`
- `PERMISSION_DENIED`
- `CHANNEL_ADDRESS_NOT_FOUND`
- `SESSION_NOT_FOUND`
- `END_USER_NOT_FOUND`
- `ORG_NOT_FOUND`
- `CONVERSATION_PRECONDITION_FAILED`
- `CONVERSATION_PROCESSING_ABORTED`
- `CHANNEL_ADDRESS_IS_INACTIVE`
- `CUSTOMER_ERROR`

## See Also

- _GitHub_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
