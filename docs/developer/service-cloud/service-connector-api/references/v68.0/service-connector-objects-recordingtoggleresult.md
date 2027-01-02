---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d79a8f2d11edeb38bdfde12eedfbf6c4914540896e70b14376dafbacdfe1c13
title: RecordingToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-recordingtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-recordingtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4aa9eb1d1f211604fe260f12a12e643ea0a2d410033b8380431b8a4d38d84606
products:
  - Service Cloud
---

# RecordingToggleResult

Represents the result when toggling the recording for a call.

## Constructor

`new RecordingToggleResult(param)`

## Functions Where Used

- [`pauseRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-pauserecording.md)
- [`resumeRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-resumerecording.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.md)

## Parameters

| Field                   | Type      | Description                                                                                                                                        |
| ----------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                   | object    | The recording toggle result.                                                                                                                       |
| param.isRecordingPaused | boolean   | Indicates whether the recording is paused.                                                                                                         |
| param.call              | PhoneCall | The call associated with this result.                                                                                                              |
| param.contactId         | string    | For multiparty or consult calls, pass the `callId` as part of `contactId`, so that Salesforce can determine which call is being paused or resumed. |
| param.initialContactId  | string    | Not needed for Salesforce Voice with Partner Telephony.                                                                                                   |
| param.instanceId        | string    | Not needed for Salesforce Voice with Partner Telephony.                                                                                                   |
| param.region            | string    | Not needed for Salesforce Voice with Partner Telephony.                                                                                                   |
