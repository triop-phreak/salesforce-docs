---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 286a011f0f62bb5ee5d6fc49ad7a8011debf687b13f073035fa6a3c1a3354a8b
title: conference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-conference.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-conference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f378a090bbfd9fa12746478cf2b3a9c7bfb179d27222b4a64adeed38cb95d8e
products:
  - Service Cloud
---

# conference

Create a conference call from multiple calls. If Multiparty Calls is enabled, this method removes a rep from a consult call and adds them to a multiparty call.

## Signature

`conference(calls) → Promise.<ConferenceResult>` (without Multiparty Calls enabled)

`conference(calls) → Promise.<HoldToggleResult>` (with Multiparty Calls enabled)

**Returns:** [ConferenceResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-conferenceresult.md) or [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-holdtoggleresult.md) — Represents the result for the `conference()` function.

## Parameters

| Field | Type                    | Description                                                                                                                                                                                                                                                        |
| ----- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| calls | Array.&lt;PhoneCall&gt; | The calls to conference together. In API version 63.0 or later, this function supports conferencing a consult call and a multiparty call if Multiparty Calls are enabled. In API version 62.0 and earlier, this function supports conferencing two calls together. |
