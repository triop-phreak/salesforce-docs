---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bec9bb079cfc67109a024f3af9d39643e5b96eef5ef3b16aa0418c5b387925a2
title: pauseRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-pauserecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-pauserecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 74f6482223af172121ec8d1654fda292849873682de13165a5451e8e187a03a1
products:
  - Service Cloud
---

# pauseRecording

Pause the recording of a call.

## Signature

`pauseRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                   |
| ----- | --------- | --------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to pause recording for. |
