---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f031683b28d52af1b674c1199c4f5923b1bad6c47e2c1e8715ce8de556bda3d
title: Route a Voice Call
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-route-call.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-route-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 750667ce0ee031772a56d038a04d104d15161bd0a392e1d07de0f7d4e85a4bc8
products:
  - Service Cloud Voice
---

# Route a Voice Call

Routes a voice call to a rep, agent, queue, or flow if Omni-Channel Unified Routing is enabled.

Use this API to route a voice call or transfer a voice call with Omni-Channel to a rep or agent, queue, or Omni-Channel flow. When a rep selects a transfer target in Omni-Channel, this API passes the call ID (Salesforce VoiceCallId or telephony vendor ContactId) as a parameter. Unlike the [Execute an Omni-Channel Flow API](https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-omniflow-execute.md), this API provides a single integration point for routing and transferring voice calls with Unified Routing.

The Route a Voice Call API returns only the routing request status of success or failure. Use this API to instruct Omni Channel to route the voice call to a specific target, and don’t depend on the response.

This API is processed if the call belongs to a contact center that has Unified Routing with Omni-Channel enabled.

## URI

`https://{MyDomain}.my.salesforce-scrt.com/telephony/v1/voiceCalls/route/{voiceCallId}`

Where `{MyDomain}` is a value configured as part of the Salesforce Voice setup and `{voiceCallId}` is the Salesforce `voiceCallId` or the telephony vendor’s contact ID.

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
|`routingTarget`|string|Specifies the Omni-Channel routing target as a Salesforce agent ID, queue ID, or Omni-Channel flow ID.|Yes|
|`fallbackQueue`|string|Specifies the fallback queue by its Salesforce queue ID. Used if routing to a flow fails.|No|
|`flowInputParameters`|string|Specifies more inputs to the Omni-Channel flow, if `routingTarget` is a flow.|No|

## Example

Request:

```javascript
PATCH /telephony/v1/voiceCalls/route/89328b83-ff42-4c85-a2af-e948124365de

{
  "routingTarget": "300SG000015iJ38YAE",
  "fallbackQueue": "00G111222333444",
  "flowInputParameters": {
      "Input1": "one",
      "Input2": "two"
  }
}
```

Response:

The API returns the routing status only. The Omni Channel routing engine routes the call to a specific user, queue, or flow.

```javascript
{
  "status": "Success"
}
```

