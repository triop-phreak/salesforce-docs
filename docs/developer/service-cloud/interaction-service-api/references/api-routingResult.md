---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68cba48bd4fd9658bfd8727c335aba5ef66509e4cd852513fd9df69a4774d747
title: Track the Routing Status of a Conversation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/interaction-service-api/references/api-routingResult.md
canonical_url: https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-routingResult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e83381e696be828eb1b02ca418039c2f1cce8bfff9299f22629706b1a14c41e5
products:
  - Service Cloud
---
# Track the Routing Status of a Conversation

Notifies Salesforce about external routing results.

This API notifies Salesforce whether a conversation has successfully routed to a rep or failed to route. Use the results to determine whether to close the AgentWork record if routing succeeds or initiate another request if routing fails. This API doesn’t handle the transfer behavior after receiving the routing result event.

Routing can fail for various reasons. For example, routing can fail if the external routing system can’t fulfill the request. Routing will also fail if the receiving rep is busy or the external routing system doesn’t respond within 60 seconds after the request was sent. If it takes a while for the system to find a potential rep or queue to handle the work item, call this API before calling the Create an AgentWork Record (`/agentWork`) API.

This API applies to the following product:

- Bring Your Own Channel for CCaaS

This API is available in version 62.0 and later.

## URI

`v1/routingResult`

## HTTP Method

POST

## Headers

### Authorization (User-Level Authentication)

**Format:** `Bearer <Salesforce Access Token>`  
String. Standard header. Used to authenticate the user, where `<Salesforce Access Token>` is the Salesforce access token used as the bearer token to make requests to the Interaction Service APIs. Required.

### Content-Type

**Format:** `application/json`  
String. Standard header. Format of the request payload. Required for any request that includes a body.

### OrgId

**Format:** `<Salesforce Org ID>`  
String. Custom header. The Salesforce org. `<Salesforce Org ID>` is the 15-character Org ID of the Salesforce org. Required.

### RequestId

**Format:** `<UUID>`  
String. Custom header. Universally Unique Identifier (`<UUID>`) that references and tracks this request. Required.

### AuthorizationContext

**Format:** `<AuthorizationContext>`  
String. Custom header. Additional information for the request authorization used to authenticate and validate requests against the connected app scopes.

- For Bring Your Own Channel for CCaaS, set `<AuthorizationContext>` to the developer name of the ConversationChannelDefinition record. For example, Partner1_ChannelDefinition1. Required.

### Sample Header

```
-H $'Authorization: Bearer 00DSG000009SWby!...LN8XxeRIxGe' \
-H "content-type: application/json" \
-H "OrgId: 00DSG000009SWby" \
-H "AuthorizationContext: Partner1_ChannelDefinition1" \
-H "RequestId: a1b23c45-c06a-4784-c96c-cb95d3321bda" \
```

## Parameters

| Property Name          | Type    | Description                                                                                                                                                                             | Required |
| :--------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------- |
| workItemId             | string  | The unique ID for the associated `MessagingSession` record. The ID is 15 characters long.                                                                                               | Yes      |
| conversationIdentifier | string  | The unique ID for the conversation channel.                                                                                                                                             | Yes      |
| success                | boolean | Indicates whether routing succeeded (`true`) or failed (`false`). If set to false, also set the `errorMessage` parameter.                                                               | Yes      |
| externallyRouted       | boolean | Indicates whether this request is being routed to an external target outside the Salesforce org (`true`) or internally through Omni-Channel routing (`false`). Default value is `true`. | Yes      |
| errorMessage           | string  | The message that’s sent to the rep stating why routing failed. Only set this field if `“success” : “false"`.                                                                            | No       |

## Example

### Request

Send a request from the partner telephony system to Salesforce when the conversation fails to route (via partner-owned routing) to the target rep.

```json
{
  "workItemId": "0Mxxx0000004DBK",
  "conversationIdentifier": "1234a5bc-52b8-43ed-9608-7997f7b88dc1",
  "success": false,
  "externallyRouted": true
  "errorMessage": "Sorry. We encountered a problem."
}
```

### Request

Send a request from the partner telephony system to Salesforce when the conversation successfully routes (via partner-owned routing) to the target rep.

```json
{
  "workItemId":"0Mxxx0000004DBK",
  "conversationIdentifier":"1234a5bc-52b8-43ed-9608-7997f7b88dc1",
  "success":true,
  "externallyRouted":false
}
```

## See Also

- _GitHub_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
- _Bring Your Own Channel for CCaaS:_ [Configure Partner-Owned Routing and Consent](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/configure-partner-routing-consent.html)
