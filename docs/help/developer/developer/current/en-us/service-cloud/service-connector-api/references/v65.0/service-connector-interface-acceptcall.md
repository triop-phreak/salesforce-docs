---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 046434e14275d49bae909bedceae8b21fcc82184abe9c9ab0ec3d0e6a31edda2
title: acceptCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-acceptcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-acceptcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1636938468383c1f968b5547f964adb5413beebee50143f1b6fa68c17b214a9d
products:
  - Service Cloud
---

# acceptCall

Accept a call.

## Signature

`acceptCall(call) → Promise.<CallResult>`

**Returns:** [CallResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-callresult.md) — Represents the result type for call-related functions.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
