---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0903fc34db1bd7239d38fa5bb628a159689a61a71a1276e93dc74f90d81c87e3
title: declineCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-declinecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-declinecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 225eeeae5a13cd9ce88a8f40a234482194e0723c12ce1cdd9b3836c9b186465b
products:
  - Service Cloud
---

# declineCall

Decline a call.

## Signature

`declineCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
