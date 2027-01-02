---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eefba3ce019774e1221df11d8a21cb196a93fad5c7915e3bff356e93decf8644
title: unmute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-unmute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-unmute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b460b354e307b6b2487bcdbe972d85b18fad8f970e7c57a2b7ef22bad4d96e15
products:
  - Service Cloud
---

# unmute

Unmute a call.

## Signature

`unmute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                                |
| ----- | --------- | ------------------------------------------------------------------------------------------ |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being unmuted. |
