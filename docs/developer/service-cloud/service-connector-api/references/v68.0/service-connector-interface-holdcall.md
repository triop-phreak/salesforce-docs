---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d6532e1fb7749c632f23fe7f2b6e3d6fde8c62ab274411fe68c58d29b10b53c
title: hold
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-holdcall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-holdcall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4bfba2b464df7ff0052377fb70b56e0651c89ffc068a41244f2bbb657a91841f
products:
  - Service Cloud
---

# hold

Put a call on hold.

## Signature

`hold(call) → Promise.<HoldToggleResult>`

**Returns:** [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-holdtoggleresult.md) — Represents the result when toggling the hold state for a call.

## Parameters

| Field | Type      | Description                                                                   |
| ----- | --------- | ----------------------------------------------------------------------------- |
| call  | PhoneCall | Reserved for future use. Currently, this value isn’t used and is always null. |
