---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e32aba0ae9c1f885f93bd79211b2ca62ce0d7673d10db5499bf14f524ced546
title: resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-resume.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f933825fd6fbb67fd11c0235ae554409da8650634f6c1ae2928fa8d5c711f101
products:
  - Service Cloud
---

# resume

Resume a call that is on hold.

## Signature

`resume(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
