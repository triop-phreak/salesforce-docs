---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff63d6ccf71d5eb3106b66b4bda9782addad647fe7dfae74a17d8f2870a5700c
title: pauseRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-pauserecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-pauserecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c7d4071de4825ae8434da9508ff628c977f8c5b1200979edbe1a3a2a8916216
products:
  - Service Cloud
---

# pauseRecording

Pause the recording of a call.

## Signature

`pauseRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                   |
| ----- | --------- | --------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to pause recording for. |
