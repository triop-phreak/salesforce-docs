---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d31a88abfb90f4a8eacfaa212b5c9ffb90fb8660a4e28e2280909b90640d09a2
title: declineCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-declinecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-declinecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b998211157dc3187a78e63bdfefe8498850cb71ce8c1c537006e72f83445e767
products:
  - Service Cloud
---

# declineCall

Decline a call.

## Signature

`declineCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
