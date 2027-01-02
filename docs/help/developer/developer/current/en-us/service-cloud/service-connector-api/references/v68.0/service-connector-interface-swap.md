---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 096a725f49568e6764e9493d8796cb58d96df4828f19213fc9af8af5f97fd50e
title: swap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-swap.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-swap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbba8e5295c68d6aa1da95f673ddba4ca6517ff98ad5eb1d65c1489677c74e86
products:
  - Service Cloud
---

# swap

Swap one call with another. When a call swap occurs, the participant on hold is resumed and the resumed participant is placed on hold.

## Signature

`swap(call1, call2) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description              |
| ----- | --------- | ------------------------ |
| call1 | PhoneCall | The first call to swap.  |
| call2 | PhoneCall | The second call to swap. |
