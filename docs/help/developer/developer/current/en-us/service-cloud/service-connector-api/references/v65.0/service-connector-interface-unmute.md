---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8fce6dbbcdeeddadd6a352226171a18096c82283bddecac7b86b53b90f93fe2
title: unmute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-unmute.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-unmute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 620c9ad5fee0d006c0324ecce20ab55463c8199fd80f8e74531c7b664737a13b
products:
  - Service Cloud
---

# unmute

Unmute a call.

## Signature

`unmute(call) → Promise.<MuteToggleResult>`

**Returns:** [MuteToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-mutetoggleresult.md) — Represents the result when toggling the mute state for a call.

## Parameters

| Field | Type      | Description                                                                                |
| ----- | --------- | ------------------------------------------------------------------------------------------ |
| call  | PhoneCall | For multi-party calls and consult calls, the call object of the call that’s being unmuted. |
