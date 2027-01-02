---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3552d949e16bdb2fba55dda390948d7a70ba2e5482910507b6963c73dcdceb0
title: Reroute a Voice Call
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-reroute-call.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-reroute-call.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46a5b5e4061f42094d256f6e2662fb7707c924a10454d9f376981d2c91a68477
products:
  - Service Cloud Voice
---

# Reroute a Voice Call

Reroutes a voice call through Omni-Channel if Unified Routing with Omni-Channel is enabled.

Use this API to reroute a voice call with Omni-Channel if routing has failed initially. For example, routing may fail if an assigned rep isn’t part of the Amazon Connect routing queue or Amazon Connect isn’t able to start a WebRTC connection with a rep’s browser. This API closes any agentWork that is already accepted and reroutes the call to a different rep. The Reroute a Voice Call API will only be processed if the call belongs to a contact center which has Unified Routing with Omni-Channel enabled.

## URI

`https://{MyDomain}.my.salesforce-scrt.com/telephony/v1/voiceCalls/{CALL ID}/reroute`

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

None

## Example

Request:

```nolang
PATCH /telephony/v1/voiceCalls/89328b83-ff42-4c85-a2af-e948124365de/reroute
```

Response:

```nolang
{"status": "Success"}
```

