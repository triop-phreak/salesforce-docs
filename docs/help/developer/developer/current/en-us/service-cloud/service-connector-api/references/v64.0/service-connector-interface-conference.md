---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3f0b0a75b29a9ce8ffb5fe37c369f4cb59dd1845fa27667afa29bb2b8351e64
title: conference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-conference.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-conference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc26e11b7fc544f4681fd799849ca081ef8634b2a4a1e0499bb1f409e9e00ea9
products:
  - Service Cloud
---

# conference

Create a conference call from multiple calls. If Multiparty Calls is enabled, this method removes a rep from a consult call and adds them to a multiparty call.

## Signature

`conference(calls) → Promise.<ConferenceResult>` (without Multiparty Calls enabled)

`conference(calls) → Promise.<HoldToggleResult>` (with Multiparty Calls enabled)

**Returns:** [ConferenceResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-conferenceresult.md) or [HoldToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-holdtoggleresult.md) — Represents the result for the `conference()` function.

## Parameters

| Field | Type              | Description                                                                                                                                                                                                                                                        |
| ----- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| calls | Array.<PhoneCall> | The calls to conference together. In API version 63.0 or later, this function supports conferencing a consult call and a multiparty call if Multiparty Calls are enabled. In API version 62.0 and earlier, this function supports conferencing two calls together. |
