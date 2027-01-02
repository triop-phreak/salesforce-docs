---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4178bdff1e5f302cca93ba6c9ab570254ee2832bcf4f4d667a91bf68f772b636
title: unmute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-unmute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-unmute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5e1f0248545099bc5b09ce481b4359e35efe416e4e600f93aea0818219d4c30
products:
  - Service Cloud
---

# unmute

Unmute a call.

## Signature

`unmute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                                |
| ----- | --------- | ------------------------------------------------------------------------------------------ |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being unmuted. |
