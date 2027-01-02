---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b31eabbc0e69aab71268ab93a3ac627b74c5ab7b4cb9161ea7124a2c26c8983
title: Reserve a Routable Number
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-dev-guide/guides/voice/voice-rest-reserve-routable-number.md
canonical_url: https://developer.salesforce.com/docs/service/voice-dev-guide/guide/voice-rest-reserve-routable-number.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5a607704f91a67265bc7ce853e91ccf1643190597f160cb4d530488cab53c90
products:
  - Service Cloud Voice
---

# Reserve a Routable Number

Reserves a routable phone number for dynamic PSTN call forwarding to Agentforce Voice.

Use this API to reserve a PSTN number from the Agentforce Voice number pool. The partner telephony system calls this API to obtain a dynamic routing number before transferring the PSTN call to Salesforce. The returned `routableNumber` is valid for a limited time and is used as the PSTN transfer destination. Salesforce uses the PSTN number along with the caller's `fromNumber` to resolve the voice session context when the call arrives. The allocated number is valid for a maximum of 180 seconds. This API is available only to organizations provisioned for Agentforce Voice with the number-pool feature enabled.

## URI

`https://{MyDomain}.my.salesforce-scrt.com/telephony/v1/voiceCalls/reserveRoutableNumber`

Where `{MyDomain}` is a value configured as part of Salesforce setup.

## HTTP Method

POST

## Headers

- Authorization: Bearer \<token>

  - : String. Standard header. The authorization token, where \<token> is the JSON Web Token (JWT). Required.

- Content-Type: \<format>

  - : String. Standard header. The format of the request body. Valid formats include JSON and XML. For example, `application/json` or `application/xml`. Required.

- Telephony-Provider-Name: \<telephony provider name>

  - : String. Custom header. The name of the telephony provider that calls this API. For example, `Amazon Connect`.

## Parameters

| Property Name | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Required |
| ------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| `countryCode` | string | The ISO 3166-1 alpha-2 country code for number pool selection. If your country isn't listed, specify the closest supported country and minimize call latency.<br/> <ul><li>Australia (AU)</li><li>Belgium (BE)</li><li>Brazil (BR)</li><li>Canada (CA)</li><li>Chile (CL)</li><li>Colombia (CO)</li><li>Cyprus (CY)</li><li>Czechia (CZ)</li><li>Denmark (DK)</li><li>Finland (FI)</li><li>France (FR)</li><li>Germany (DE)</li><li>Hong Kong (HK)</li><li>Ireland (IE)</li><li>Israel (IL)</li><li>Italy (IT)</li><li>Japan (JP)</li><li>Lithuania (LT)</li><li>Luxembourg (LU)</li><li>Mexico (MX)</li><li>Netherlands (NL)</li><li>New Zealand (NZ)</li><li>Norway (NO)</li><li>Philippines (PH)</li><li>Poland (PL)</li><li>Romania (RO)</li><li>Singapore (SG)</li><li>Slovakia (SK)</li><li>Slovenia (SI)</li><li>South Korea (KR)</li><li>Spain (ES)</li><li>Sweden (SE)</li><li>Switzerland (CH)</li><li>Thailand (TH)</li><li>United Kingdom (GB)</li><li>United States (US)</li></ul> | Yes      |
| `fromNumber`  | string | The caller's phone number in E.164 format. For example, `+14155551234`. This number is used for validation during call lookup.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Yes      |
| `context`     | object | The voice-call context associated with this reservation. See [context](#context).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Yes      |

## context

| Property Name        | Type                   | Description                                                                                                                                                                                                                                                                                                                                                                                           | Required |
| -------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `scrt2Domain`        | string                 | The SCRT2 domain URL for the Salesforce organization. For example, `https://example.my.salesforce-scrt.com`.                                                                                                                                                                                                                                                                                          | Yes      |
| `toNumber`           | string                 | The virtual phone number in E.164 format that you configure in Salesforce.                                                                                                                                                                                                                                                                                                                            | Yes      |
| `callId`             | string                 | The ID of the initial voice call record (VC1) that's created when the inbound call to the partner contact center. If omitted, context chaining with the parent voice call doesn't happen.                                                                                                                                                                                                             | No       |
| `transactionId`      | string                 | A UUID that uniquely identifies this reserveRoutableNumber request. If provided, Salesforce uses this value to support idempotent retry behavior. If the partner contact center retries the request due to a timeout or transient error, passing the same transactionId ensures that a duplicate phone number lease isn't created. Idempotency support takes effect only when this value is supplied. | No       |
| `partnerCallId`      | string                 | Vendor call key or UUID for the originating call leg.                                                                                                                                                                                                                                                                                                                                                 | No       |
| `additionalParams`   | object\<string,string> | Free-form key/value parameters reserved for future use (phase 2).                                                                                                                                                                                                                                                                                                                                     | No       |
| `originalFromNumber` | string                 | Optional E.164 caller number before a partner rewrites `fromNumber` in number mode. For example, `+14155551111`.                                                                                                                                                                                                                                                                                      | No       |

## Example

Request:

```javascript
POST /telephony/v1/voiceCalls/reserveRoutableNumber

{
  "countryCode": "US",
  "fromNumber": "+14155551234",
  "context": {
    "scrt2Domain": "https://example.my.salesforce-scrt.com",
    "toNumber": "+15551234567",
    "callId": "0LQxx0000004ABcGAM",
    "transactionId": "8f3c9e2a-1b4d-4e7f-9a0c-2d6e1f3b5a8c"
  }
}
```

Response:

```javascript
{
  "status": "success",
  "mode": "number",
  "handle": {
    "routableNumber": "+14155559876",
    "uid": "lease:did:+14155559876:1716234311",
    "expiresAt": "2026-05-22T18:45:11Z"
  }
}
```
