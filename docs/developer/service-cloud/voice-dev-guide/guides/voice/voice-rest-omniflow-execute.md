---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be0f863357a2031acdcbacebb43b28d9e7ddecf8171ce42dba501e30f85ade9e
title: Execute an Omni-Channel Flow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-omniflow-execute.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-omniflow-execute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 604b1b0c03388dc262aef8692afe5421a604fb1ab0473691b792cc042a54458f
products:
  - Service Cloud Voice
---

# Execute an Omni-Channel Flow

Executes the Omni-Channel flow to route voice calls. It passes the call ID (Salesforce VoiceCallId or telephony vendor ContactId) as parameters to the flow and returns the rep or queue routing instructions to the contact flow. By default, Salesforce Voice uses the Omni-Channel flow (or fallback queue) specified for the phone channel that matches the dialed number. If the dialed number doesn’t match an existing phone channel, you can optionally set a new dialed number, Omni-Channel flow, and fallback queue as input parameters to this API call.

## URI

`https://{MyDomain}.my.salesforce-scrt.com/telephony/v1/voiceCalls/{CALL ID}/omniFlow`

Where `{MyDomain}` is a value configured as part of Salesforce Voice setup and `{CALL ID}` is the Salesforce `voiceCallId` or the telephony vendor’s contact ID.

## HTTP Method

PATCH

## Headers

- Authorization: Bearer \<token>

    - : String. Standard header. The authorization token, where \<token> is the JSON Web Token (JWT). Required.

- Content-Type: \<format>

    - : String. Standard header. The format of the request body. Valid formats include JSON and XML. For example, `application/json` or `application/xml`. Required.

- Telephony-Provider-Name: \<telephony provider name>

    - : String. Custom header. The name of the telephony provider that calls this API. For example, `Amazon Connect`.

## Parameters

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`dialedNumber`|string|Set a new dialed number to account for a dialed number that doesn’t have a [phone channel set up](https://help.salesforce.com/s/articleView?id=service.omnichannel_route_calls_with_omni_flow.htm&type=5). Dialed number is the phone number called.|Yes|
|`flowDevName`|string|Set the Omni-Channel flow using its developer name.|No|
|`fallbackQueue`|string|Set the fallback queue using its Salesforce queue developer name or ID.|No|
|`flowInputParameters`|string|Set additional inputs to the Omni-Channel flow.|No|

**important:** Salesforce Voice uses this order of precedence to route voice calls.

1.  Uses the Omni-Channel Flow and Fallback Queue settings for the phone channel that matches the dialed number. The flow takes precedence. If the flow fails, the fallback queue is used.
2.  Uses the `flowDevName` and `fallbackQueue` parameters specified in the `Execute Omniflow` API call.

If none of this criteria is satisfied or the admin doesn’t map the Salesforce and telephony queues, the call fails.

## Example

Request:

```javascript
PATCH /telephony/v1/voiceCalls/0LQRM0000006CSz/omniFlow
{
    "dialedNumber": "+18445791189"
    "flowDevName": "Route_VoiceCall",
    "fallbackQueue": "00G111222333444",
    "flowInputParameters": {
        "Input1": "one",
        "Input2": "two"
    }
}
```

Response without errors:

```javascript
{
  "agent": "[AGENT_INFO]",
  "queue": "[QUEUE_INFO]"}
```

**note:** AGENT_INFO and QUEUE_INFO correspond to the ExternalId field in the CallCenterRoutingMap

Response with errors:

```javascript
{
  "errors": ["error1", "error2"]
}
```

**note:** When Unified Routing with Skill-Based Routing is used, the **ExecuteOmniFlow** API doesn’t return the assigned Agent ID or Queue ID in the response. The agent or queue assignment happens after the API call is complete, based on agent skills or availability.

