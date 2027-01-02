---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2671f0a0326f351a605f111e27cfc4b1cf16e31b786ced6ca221a0ba9972af7f
title: hold
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-holdcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-holdcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14f6c605b24d019316b7e4358b2f9d1b13db6d80dea46b317464f4520a2a9605
products:
  - Service Cloud
---

# hold

Put a call on hold.

## Signature

`hold(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
