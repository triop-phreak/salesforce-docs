---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cddf704217472480fb1b0137daf38821024622f0b47550da3a28de7bcbc0c926
title: resumeRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-resumerecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-resumerecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ac428624da3fe4fee73c9a76fc46e6da068b54aa182200eb6c1284ce33c23a5
products:
  - Service Cloud
---

# resumeRecording

Resume recording a call.

## Signature

`resumeRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                    |
| ----- | --------- | ---------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to resume recording for. |
