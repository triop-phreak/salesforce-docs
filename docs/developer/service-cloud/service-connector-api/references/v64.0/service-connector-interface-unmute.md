---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84ccbf1e4ba93dcb12785f39a63d15d2249c506957eb946d077faa67c8b490d2
title: unmute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-unmute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-unmute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65dd24a2f4a077a9f83796b74416d71a9893d7c6623af4784a0684bcab9974c3
products:
  - Service Cloud
---

# unmute

Unmute a call.

## Signature

`unmute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                                |
| ----- | --------- | ------------------------------------------------------------------------------------------ |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being unmuted. |
