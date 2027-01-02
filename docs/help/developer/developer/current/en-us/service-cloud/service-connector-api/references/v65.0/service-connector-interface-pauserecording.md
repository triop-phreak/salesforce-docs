---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb14bcd4ba871af51b67785e9d0b3c43d59cdc59a1c5b007a7caca735f7b44d0
title: pauseRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-pauserecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-pauserecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f2769a7ed71365f358af308c7d4454d2a8eec6be7b34302d336ea5f9e1134ff
products:
  - Service Cloud
---

# pauseRecording

Pause the recording of a call.

## Signature

`pauseRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                   |
| ----- | --------- | --------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to pause recording for. |
