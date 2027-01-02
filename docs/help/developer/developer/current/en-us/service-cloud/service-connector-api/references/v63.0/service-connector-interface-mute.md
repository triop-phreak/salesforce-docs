---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76c886430c53f3cc311bc9b0cc115f2b1263cc4081ead7dff4a91f62b4f503af
title: mute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-mute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-mute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5036823e35a9b4134f4181de712b142f66d0eec1d871d714c6a519ddf4a18165
products:
  - Service Cloud
---

# mute

Mute a call.

## Signature

`mute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                              |
| ----- | --------- | ---------------------------------------------------------------------------------------- |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being muted. |
