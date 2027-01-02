---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fced9f8a5adfa94e7d8cdfee4c4387d258a00f08d9c91591a98049bc796cdb5
title: resumeRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-resumerecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-resumerecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71972edc774a19cc53d2c991bdb5cf902883efd64760624f821f4d79b67b83d1
products:
  - Service Cloud
---

# resumeRecording

Resume recording a call.

## Signature

`resumeRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                    |
| ----- | --------- | ---------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to resume recording for. |
