---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea3c961e166c351e9c3bb4670367455ed165302b687b60125d5fd13e3b4c39ed
title: endCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-endcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-endcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c5a4f27126ee05ebe6697e15043a8be18267a1c8ba2816817a44c851f05982d
products:
  - Service Cloud
---

# endCall

End a call.

## Signature

`endCall(call) → Promise.<HangupResult>`

**Returns:** [HangupResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-hangupresult.md) — Represents a result type for an ended call.

## Parameters

| Field | Type      | Description           |
| ----- | --------- | --------------------- |
| call  | PhoneCall | The call to be ended. |
