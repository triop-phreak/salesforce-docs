---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e8c2fad4bbb95977864505a47327be5a7711000901ad0dc254d0188a86962210
title: hold
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-holdcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-holdcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15d04f95ebf118789493239c0569ebfb7dae0650014f3813c9fe8472b86c113c
products:
  - Service Cloud
---

# hold

Put a call on hold.

## Signature

`hold(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
