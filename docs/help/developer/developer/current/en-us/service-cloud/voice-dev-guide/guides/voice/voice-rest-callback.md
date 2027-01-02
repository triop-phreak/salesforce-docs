---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbf15980f96707db710f273f76dc128262221aa286930bb61af3f8561ac6843e
title: Request a Callback
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-callback.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-callback.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad42c149016a9d88db3e433dfd72b16d0f87cfc29dada7aa0332ce6774c008ec
products:
  - Service Cloud Voice
---

# Request a Callback

Creates a callback request for a voice call if Omni-Channel Unified Routing is enabled.

Invoke this API to request a callback from Salesforce by creating a ContactRequest record and returning its recordId. The ContactRequest can then be routed through Omni-Channel Unified Routing in Salesforce. Optionally, control callback timing and whether reps can review ContactRequest details before manually making the call or whether Omni-Channel starts the call immediately after routing.

The Request a Callback API will only be processed if the call belongs to a contact center which has Unified Routing with Omni-Channel enabled.

## URI

`https://{MyDomain}.my.salesforce-scrt.com/telephony/v1/voiceCalls/{CALL ID}/requestCallback`

Where `{MyDomain}` is a value configured as part of Salesforce Voice setup and `{CALL ID}` is the Salesforce `voiceCallId` or the telephony vendor’s contact ID.

## HTTP Method

POST

## Headers

- Authorization: Bearer \<token>

    - : String. Standard header. The authorization token, where \<token> is the JSON Web Token (JWT). Required.

- Content-Type: \<format>

    - : String. Standard header. The format of the request body. Valid format is JSON. For example, `application/json`. Required.

- Telephony-Provider-Name: \<telephony provider name>

    - : String. Custom header. The name of the telephony provider that calls this API. For example, `Amazon Connect`.

## Parameters

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`callbackNumber`|string|Sets the number that the customer requested to be called back at.|Yes|
|`isPreviewCallback`|boolean|Specifies whether the rep or the system initiates the callback. If `true`, the rep can review the accepted ContactRequest before dialing manually. If `false`, Omni-Channel dials immediately when the rep accepts the work. The default is `false`.|No|
|`scheduledRoutingDateTime`|dateTime|Sets the date and time in ISO 8601 format that the customer requests to be called back at.|No|

## Example

Request:

```javascript
POST /telephony/v1/voiceCalls/89328b83-ff42-4c85-a2af-e948124365de/requestCallback

{
  "callbackNumber": "+18445791189",
  "isPreviewCallback": true,
  "scheduledRoutingDateTime": "2026-02-26T15:40:52Z"
}
```

Response:

```javascript
{
  "recordId": "0TzLT00000000w50AA"
}
```

