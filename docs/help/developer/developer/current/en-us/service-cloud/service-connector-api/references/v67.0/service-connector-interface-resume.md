---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7b243d6cf3b9e0518eca14e2d38bbd4a292d334cc9b166c4b50f5576b07fa2a
title: resume
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-resume.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-resume.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c5601b84ce8fbc25c83895eeddbc939a063c0055e758ae79bcdf5fc82505a50
products:
  - Service Cloud
---

# resume

Resume a call that is on hold.

## Signature

`resume(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
