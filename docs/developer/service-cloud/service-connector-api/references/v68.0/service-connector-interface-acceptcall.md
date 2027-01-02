---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cf7c333c95e2fe24513df7104b3b690fcc71b8a4fc3c66300909edbf0a4c2bd
title: acceptCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-acceptcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-acceptcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79ae24fc63d72da6d616ee50385eade1b1d093a29d23c1feb10bc2aa634abf87
products:
  - Service Cloud
---

# acceptCall

Accept a call.

## Signature

`acceptCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
