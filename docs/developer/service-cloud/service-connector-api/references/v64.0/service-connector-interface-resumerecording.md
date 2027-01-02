---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55ab65b5699fd4bafabbbd558d31602606022cca2da795b149dfb02567e66c1a
title: resumeRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-resumerecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-resumerecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 785bb733e5c48a5c89fe968b1875c4d370d13b4fbb504726d67e583c9364802a
products:
  - Service Cloud
---

# resumeRecording

Resume recording a call.

## Signature

`resumeRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                    |
| ----- | --------- | ---------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to resume recording for. |
