---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8bbd435df9d1672a683227e8e7e3125ccb340027cd03b5a6115a5cd2370af96
title: hold
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-holdcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-holdcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aaac269e18a86f44795cfd28bfb3a48e65a206c67ef8ce5200211cab01ac978
products:
  - Service Cloud
---

# hold

Put a call on hold.

## Signature

`hold(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
