---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d48c94b65da84ffaff0a3b57123bb44f98b1cf9e4bcf7d08f5b9701dd551ea5a
title: declineCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-declinecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-declinecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: feba60486c74404e40c0e4dcf16111d43e9b4f2643fafb2d51e5ad7ad25b6ded
products:
  - Service Cloud
---

# declineCall

Decline a call.

## Signature

`declineCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
