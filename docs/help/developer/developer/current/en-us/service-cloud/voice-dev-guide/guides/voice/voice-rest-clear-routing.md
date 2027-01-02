---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fc5669c2f51e8531b5f8a543a83b94994ed93fbfdf29896726ac9658004b1cc
title: Clear Routing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-clear-routing.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-clear-routing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5fbb429c8e86d99f83cb2125fc989aeade802e37e643ead7d306b26d35f4436
products:
  - Service Cloud Voice
---

# Clear Routing

Deletes the PendingServiceRouting (PSR) record for a voice call. This API doesn’t need to be called for most scenarios; the PSR record is automatically deleted when the call is no longer being routed. However, there are some scenarios, like for missed or abandoned calls when using partner telephony systems (excluding Amazon Connect), where you must explicitly call this API to clear the PSR record.

## URI

`https://{MyDomain}.my.salesforce-scrt.com/telephony/v1/voiceCalls/{CALL ID}/clearRouting`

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

None.

**See Also**  


-   [*Salesforce Help:* The Routing Lifecycle](https://help.salesforce.com/s/articleView?id=service.omnichannel_psr_lifecycle.htm&type=5)

