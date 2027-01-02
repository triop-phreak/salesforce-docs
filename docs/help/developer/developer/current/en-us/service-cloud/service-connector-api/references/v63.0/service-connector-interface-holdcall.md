---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8b85ba9fe74743e9673f3eb83e5b43f2061b71a0041c9850a7c9243e70f8ad3
title: hold
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-holdcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-holdcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e4f3eb4141ff53a9d02b8cbf206828ed7edb90d055fc1e21c30e2fb236ece12
products:
  - Service Cloud
---

# hold

Put a call on hold.

## Signature

`hold(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
