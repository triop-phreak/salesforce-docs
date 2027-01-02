---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8cc0f7f396e6480d11dbeb56efd2280d6b7e475e56d611702f39cc2045fdf18
title: declineCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-declinecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-declinecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8424bdd91a7ae90deed00ed61fb027a33ee9b7a96418fad452a4ccffebd2e57
products:
  - Service Cloud
---

# declineCall

Decline a call.

## Signature

`declineCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
