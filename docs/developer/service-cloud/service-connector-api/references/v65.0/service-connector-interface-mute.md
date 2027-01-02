---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ad93d56cb633db62615693379290e011cc11dc00ba7823ee97d1f475301197e
title: mute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-mute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-mute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cc4fa882a842a693c5e87a648991d53ee152d617d0f068c4b665398a2ec23a8
products:
  - Service Cloud
---

# mute

Mute a call.

## Signature

`mute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                              |
| ----- | --------- | ---------------------------------------------------------------------------------------- |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being muted. |
