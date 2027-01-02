---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b733185541bec230b4702da03a979cf731c7dd1bba69d13a091759851699b146
title: pauseRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-pauserecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-pauserecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdf390ae21bd821187c24ef55f7a247c18be40250d608090c20cbb059c15de53
products:
  - Service Cloud
---

# pauseRecording

Pause the recording of a call.

## Signature

`pauseRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                   |
| ----- | --------- | --------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to pause recording for. |
