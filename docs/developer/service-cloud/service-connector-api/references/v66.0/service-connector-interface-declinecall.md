---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9db4d50b96458fc94996fbe3a108206a7cf336692bf906af25c5fb0848726aa5
title: declineCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-declinecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-declinecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c40b52b2c1583c2a7ad4af838f64c02bef2f6231f4404a7d74003c565004ccb
products:
  - Service Cloud
---

# declineCall

Decline a call.

## Signature

`declineCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
