---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c35ed355f5f743a2459280928b074081e5f7a3aa52e0f679aee2db38351de114
title: acceptCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-acceptcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-acceptcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc682998ffae35d69705194c7a9a2ada9567414558c2d591d8a98603b01e7c6d
products:
  - Service Cloud
---

# acceptCall

Accept a call.

## Signature

`acceptCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
