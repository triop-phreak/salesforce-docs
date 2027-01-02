---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76d61024bda781672e5d7e29af3200efe36e17c15c9a73398627ec53683a5a57
title: RecordingToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-recordingtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-recordingtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38f035bec87616fd0060b70c451fc44711408f96fb17c3a0b0c0f5692ed6a015
products:
  - Service Cloud
---

# RecordingToggleResult

Represents the result when toggling the recording for a call.

## Constructor

`new RecordingToggleResult(param)`

## Functions Where Used

- [`pauseRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-pauserecording.md)
- [`resumeRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-resumerecording.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-base-publishevent.md)

## Parameters

| Field                   | Type      | Description                                                                                                                                        |
| ----------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                   | object    | The recording toggle result.                                                                                                                       |
| param.isRecordingPaused | boolean   | Indicates whether the recording is paused.                                                                                                         |
| param.call              | PhoneCall | The call associated with this result.                                                                                                              |
| param.contactId         | string    | For multiparty or consult calls, pass the `callId` as part of `contactId`, so that Salesforce can determine which call is being paused or resumed. |
| param.initialContactId  | string    | Not needed for Service Cloud Voice with Partner Telephony.                                                                                         |
| param.instanceId        | string    | Not needed for Service Cloud Voice with Partner Telephony.                                                                                         |
| param.region            | string    | Not needed for Service Cloud Voice with Partner Telephony.                                                                                         |
