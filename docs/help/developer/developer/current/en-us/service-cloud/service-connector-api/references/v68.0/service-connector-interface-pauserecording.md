---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2047df552678d285911509406da0e863b506beff7d28ac424266b7cc2974f98
title: pauseRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-pauserecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-pauserecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18629a108031b631917ce82baa6363868a08a34a4303a6a5fd5e41deceb423e9
products:
  - Service Cloud
---

# pauseRecording

Pause the recording of a call.

## Signature

`pauseRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                   |
| ----- | --------- | --------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to pause recording for. |
