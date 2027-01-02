---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3f4604ca06de58a5d210f4bb8e735e6ebbdff18f5006839e67b6c920c229b87
title: resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-resume.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 860f0498fac0ed537003e62cd0d0fb863684586dadf32f8bd139533a22f479df
products:
  - Service Cloud
---

# resume

Resume a call that is on hold.

## Signature

`resume(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
