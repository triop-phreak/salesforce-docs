---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13f18b0a358ecb2adea2aecbd35bac9a8175cc5da1748cbaacea90fa59b46e2c
title: acceptCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-acceptcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-acceptcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b1fde5575f6aada9ce2c4569bb206c899e624cb42c0a93fa7a1e8256889a88e
products:
  - Service Cloud
---

# acceptCall

Accept a call.

## Signature

`acceptCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
