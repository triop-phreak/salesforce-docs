---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a272d1fa2fa465e0f5b984711a55d65d875336e7637863f469aac6721362bbb
title: acceptCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-acceptcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-acceptcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e83312e9865a509e05184642ff4a25670d988eb1ca39a186d23a86804c378a8b
products:
  - Service Cloud
---

# acceptCall

Accept a call.

## Signature

`acceptCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
