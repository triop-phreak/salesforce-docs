---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9825d9415c19e9a739e40574840070e21d7781be649298559ef92e507e9f3904
title: hold
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-holdcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-holdcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71c9498ccd83097aff81eb134ba5c09025a0d2152d3b832ae3fa99f978ca03f5
products:
  - Service Cloud
---

# hold

Put a call on hold.

## Signature

`hold(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
