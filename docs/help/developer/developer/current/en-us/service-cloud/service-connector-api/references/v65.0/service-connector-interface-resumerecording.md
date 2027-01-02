---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d270da6550feed040c0cee4442d63e519a698b67d89dd7245e807416945632e9
title: resumeRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-resumerecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-resumerecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 125fb89c479c6f8d5c149e31df1a1ccf38b629489206c9006ccdb79699357eb8
products:
  - Service Cloud
---

# resumeRecording

Resume recording a call.

## Signature

`resumeRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                    |
| ----- | --------- | ---------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to resume recording for. |
