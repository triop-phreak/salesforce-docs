---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80806fcb38080c4ef633508a09332a000278e336a5d77ed9efbf8ab5c58632e5
title: unmute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-unmute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-unmute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e3e86b1bc8826cfe2b2d6a23e8cda476ca247c2c6480a93587e003d48618dc8
products:
  - Service Cloud
---

# unmute

Unmute a call.

## Signature

`unmute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                                |
| ----- | --------- | ------------------------------------------------------------------------------------------ |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being unmuted. |
