---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7027ae0dbb9011c2ea0b9e70494b5633ae0de2e30b63c33b1d22b80a3959f858
title: conference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-conference.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-conference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 614deb841091b82f870939550fd20457671cfd6ab7a636cf267c1cd0f2b5b09b
products:
  - Service Cloud
---

# conference

Create a conference call from multiple calls. If Multiparty Calls is enabled, this method removes a rep from a consult call and adds them to a multiparty call.

## Signature

`conference(calls) → Promise.<ConferenceResult>` (without Multiparty Calls enabled)

`conference(calls) → Promise.<HoldToggleResult>` (with Multiparty Calls enabled)

**Returns:** [ConferenceResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-conferenceresult.md) or [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-holdtoggleresult.md) — Represents the result for the `conference()` function.

## Parameters

| Field | Type   | Description                                                                                                                                                                                                                                                        |
| ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| calls | Array. | The calls to conference together. In API version 63.0 or later, this function supports conferencing a consult call and a multiparty call if Multiparty Calls are enabled. In API version 62.0 and earlier, this function supports conferencing two calls together. |
