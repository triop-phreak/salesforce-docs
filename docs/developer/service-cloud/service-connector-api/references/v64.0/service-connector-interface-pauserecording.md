---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef36cfbb172f786227b7efac7d874180b5a8492f98ee1d080d1497487cd64b2b
title: pauseRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-pauserecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-pauserecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 723e684b2daa61d1550cbba0c8cd1d00c59da08d8333dbaaa0f5b4b3c41afe2f
products:
  - Service Cloud
---

# pauseRecording

Pause the recording of a call.

## Signature

`pauseRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                   |
| ----- | --------- | --------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to pause recording for. |
