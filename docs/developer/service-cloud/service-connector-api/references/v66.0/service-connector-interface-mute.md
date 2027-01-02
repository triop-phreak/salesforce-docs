---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc2a35f2eb0a50e7c8ea1c89cbbcb7547706d5b98235aeac3c3dc384255d7788
title: mute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-mute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-mute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aea2c36a7b3d0d2712488e38268e64e7ec5ebcf8dd53c5b73f1626201e17791
products:
  - Service Cloud
---

# mute

Mute a call.

## Signature

`mute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                              |
| ----- | --------- | ---------------------------------------------------------------------------------------- |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being muted. |
