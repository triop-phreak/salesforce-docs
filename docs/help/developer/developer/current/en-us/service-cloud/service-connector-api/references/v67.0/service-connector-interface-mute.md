---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 065a93320cee35e294a310dd5bd6c936d7244e80e6ff839ae4b0785c42f691ed
title: mute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-mute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-mute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 006c8380df58ee4fd3f865302083641b6eba351c3580b5402eb813af0faa37fa
products:
  - Service Cloud
---

# mute

Mute a call.

## Signature

`mute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                              |
| ----- | --------- | ---------------------------------------------------------------------------------------- |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being muted. |
