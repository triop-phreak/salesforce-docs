---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dcbafab3ba304a98f2fc84101f9b3b001a73c05b37469fc81917cc83e62cb0f
title: swap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-swap.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-swap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77d41d211d6d9f689e51d898ea20bdb31ad7e004de6b6a2147a1b177de1a4327
products:
  - Service Cloud
---

# swap

Swap one call with another. When a call swap occurs, the participant on hold is resumed and the resumed participant is placed on hold.

## Signature

`swap(call1, call2) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description              |
| ----- | --------- | ------------------------ |
| call1 | PhoneCall | The first call to swap.  |
| call2 | PhoneCall | The second call to swap. |
