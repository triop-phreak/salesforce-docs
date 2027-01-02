---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53a8d49b06f5cfec7802e11195371cb58ac0e64d0855d29dbb7f1db8a7426689
title: resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-resume.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14bbcd0638306ac43abc597bb4cd8b4a747c9d600d2e5dce1993f413a792e9a6
products:
  - Service Cloud
---

# resume

Resume a call that is on hold.

## Signature

`resume(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
