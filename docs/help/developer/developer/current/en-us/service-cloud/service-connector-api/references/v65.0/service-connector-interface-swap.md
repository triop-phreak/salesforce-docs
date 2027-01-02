---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1abf32aef167c340dc5add08cdcb79fe22dee2449caa2b98900ba2120419eea7
title: swap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-swap.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-swap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3202b77d12561a00eedc522f3703754fd18c05c4f6d14d33100cc5547620e7c
products:
  - Service Cloud
---

# swap

Swap one call with another. When a call swap occurs, the participant on hold is resumed and the resumed participant is placed on hold.

## Signature

`swap(call1, call2) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description              |
| ----- | --------- | ------------------------ |
| call1 | PhoneCall | The first call to swap.  |
| call2 | PhoneCall | The second call to swap. |
