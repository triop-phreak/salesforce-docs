---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9332213eb9e588693fb2ddb18d42ffb7c4562e450d6a751f6bc50723e9759e78
title: unmute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-unmute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-unmute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ec50376cdbce9c7f8ab40bfdb7fa643b000218215eb989e5a503f314bab89fe
products:
  - Service Cloud
---

# unmute

Unmute a call.

## Signature

`unmute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                                |
| ----- | --------- | ------------------------------------------------------------------------------------------ |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being unmuted. |
