---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3423bcebe0f5eb3d9a3b3c6cfdfa0d63b4af98c21af7de97246a7cc0e78247a
title: swap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-swap.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-swap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f9739114827be1ddcb6f54d9ed54a8c5601806c5b48c866a0e0aa5e935d90f4
products:
  - Service Cloud
---

# swap

Swap one call with another. When a call swap occurs, the participant on hold is resumed and the resumed participant is placed on hold.

## Signature

`swap(call1, call2) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description              |
| ----- | --------- | ------------------------ |
| call1 | PhoneCall | The first call to swap.  |
| call2 | PhoneCall | The second call to swap. |
