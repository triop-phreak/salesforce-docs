---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fa473d7d51f29c9b9dc1f2493ade25f357de38e9ad236673d8a6516118a11f9
title: acceptCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-acceptcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c61b1bb747349da5a606d1574abf7d4a5cdb745b3b65e7e6cd92fd4134d98bb2
products:
  - Service Cloud
---

# acceptCall

Accept a call.

## Signature

`acceptCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
