---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16281e9f116ba9ac179f2a56b5ab1a5600d0ed44e2de4697076a2bfed39bedbb
title: mute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-mute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-mute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40141a28aa4b156be5d6e65e312e284f1946f5287bd5fe920066957500b9b1b7
products:
  - Service Cloud
---

# mute

Mute a call.

## Signature

`mute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                              |
| ----- | --------- | ---------------------------------------------------------------------------------------- |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being muted. |
