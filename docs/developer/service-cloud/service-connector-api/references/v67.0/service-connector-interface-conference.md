---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 834a09145f68efc2e8480316af63639a34582079f3d465c2afe0b0ab1120cb09
title: conference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-conference.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-conference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd05d4fa3aaaf17dd9ef9668433334c81d0b0cf1fde451a6e063ade46a4a5d8a
products:
  - Service Cloud
---

# conference

Create a conference call from multiple calls. If Multiparty Calls is enabled, this method removes a rep from a consult call and adds them to a multiparty call.

## Signature

`conference(calls) → Promise.<ConferenceResult>` (without Multiparty Calls enabled)

`conference(calls) → Promise.<HoldToggleResult>` (with Multiparty Calls enabled)

**Returns:** [ConferenceResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-conferenceresult.md) or [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-holdtoggleresult.md) — Represents the result for the `conference()` function.

## Parameters

| Field | Type   | Description                                                                                                                                                                                                                                                        |
| ----- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| calls | Array. | The calls to conference together. In API version 63.0 or later, this function supports conferencing a consult call and a multiparty call if Multiparty Calls are enabled. In API version 62.0 and earlier, this function supports conferencing two calls together. |
