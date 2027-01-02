---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a2a4d52bdeb461ea897752752a06c21e68e60e9c97365f4c755b998728a9ef1
title: conference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-conference.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-conference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d7f32c112f97a19edd47f1c8e0510f22911d45144b55619f0031a6c8a6340e4
products:
  - Service Cloud
---

# conference

Create a conference call from multiple calls. If Multiparty Calls is enabled, this method removes a rep from a consult call and adds them to a multiparty call.

## Signature

`conference(calls) → Promise.<ConferenceResult>` (without Multiparty Calls enabled)

`conference(calls) → Promise.<HoldToggleResult>` (with Multiparty Calls enabled)

**Returns:** [ConferenceResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-conferenceresult.md) or [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-holdtoggleresult.md) — Represents the result for the `conference()` function.

## Parameters

| Field | Type                    | Description                                                                                                                                                                                                                                                        |
| ----- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| calls | Array.&lt;PhoneCall&gt; | The calls to conference together. In API version 63.0 or later, this function supports conferencing a consult call and a multiparty call if Multiparty Calls are enabled. In API version 62.0 and earlier, this function supports conferencing two calls together. |
