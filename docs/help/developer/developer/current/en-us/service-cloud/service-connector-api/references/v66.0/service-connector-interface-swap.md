---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 589779b24e261cccdd76ff07b99db3d82dbeb88d0ba82804427dec15374e033c
title: swap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-swap.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-swap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dc004692f2e07d68edca256f3e347cee121abc4bd794e9e39eb2cfa8b2baabe
products:
  - Service Cloud
---

# swap

Swap one call with another. When a call swap occurs, the participant on hold is resumed and the resumed participant is placed on hold.

## Signature

`swap(call1, call2) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description              |
| ----- | --------- | ------------------------ |
| call1 | PhoneCall | The first call to swap.  |
| call2 | PhoneCall | The second call to swap. |
