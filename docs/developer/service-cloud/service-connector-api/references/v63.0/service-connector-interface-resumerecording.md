---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcdda22809b5c5d8529fb952235372f368ca6d1b290c0942a6e24aa39cf9dfb3
title: resumeRecording
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-resumerecording.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-resumerecording.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a31a57d510ae6de4847c83ecae12f2552e22591e121a6904c55e1344a1646163
products:
  - Service Cloud
---

# resumeRecording

Resume recording a call.

## Signature

`resumeRecording(call) → Promise.<RecordingToggleResult>`

**Returns:** [RecordingToggleResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-recordingtoggleresult.md) — Represents the result when toggling the recording for a call.

## Parameters

| Field | Type      | Description                                                                                    |
| ----- | --------- | ---------------------------------------------------------------------------------------------- |
| call  | PhoneCall | Required if the `callType` is `Consult`; otherwise optional. The call to resume recording for. |
