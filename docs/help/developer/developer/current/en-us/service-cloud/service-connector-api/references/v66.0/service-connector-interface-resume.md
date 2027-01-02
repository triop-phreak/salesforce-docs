---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 697b83e7e121b7673954ac6f4f3d0578073d478015e7b74022b23fcecb7c26df
title: resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-resume.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33c0ca039d742e25e89832ee19c37d18e8b4b31ce6afa7cd1f128f9e676014ed
products:
  - Service Cloud
---

# resume

Resume a call that is on hold.

## Signature

`resume(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
