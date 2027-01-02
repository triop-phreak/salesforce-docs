---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa13bacbeb22ba6d2b506da52683c310ab7bc12a0e3427c7293ed1bf05330bde
title: swap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-swap.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-swap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26964ced1f43b28f15b31ac2a81295aeee050d31e5278177391fe39adf6efd0a
products:
  - Service Cloud
---

# swap

Swap one call with another. When a call swap occurs, the participant on hold is resumed and the resumed participant is placed on hold.

## Signature

`swap(call1, call2) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description              |
| ----- | --------- | ------------------------ |
| swap1 | PhoneCall | The first call to swap.  |
| swap2 | PhoneCall | The second call to swap. |
