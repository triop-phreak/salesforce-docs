---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bceec2d75e131a60947e030fc46d3f2606a522bfe121467df6b3f5f26324b94c
title: mute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-mute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-mute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 246e81c7d9c4b708fceda44a97a8651b7deeefee361949adaaac6765a4d13db1
products:
  - Service Cloud
---

# mute

Mute a call.

## Signature

`mute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                              |
| ----- | --------- | ---------------------------------------------------------------------------------------- |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being muted. |
