---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bd71755fdb4244f0b4d40d12030bdcb7a882abcaa20f4e1a9faa02dbf0de757
title: declineCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-declinecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-declinecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5abf3629babc16e4430f7f428aaa1323614675c1d8d164fe6938ad1372ed61ee
products:
  - Service Cloud
---

# declineCall

Decline a call.

## Signature

`declineCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
