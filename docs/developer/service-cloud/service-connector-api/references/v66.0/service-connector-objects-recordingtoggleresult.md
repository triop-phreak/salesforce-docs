---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9cea0080f4a9c3b1ec1180b0e07bc2a3f2ca8367c5cca0cf39afc279f7938d6
title: RecordingToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-recordingtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-recordingtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f00b2a34a17f76a8f5440eb46c03873b91926d596c93adedede62853ac3e636d
products:
  - Service Cloud
---

# RecordingToggleResult

Represents the result when toggling the recording for a call.

## Constructor

`new RecordingToggleResult(param)`

## Functions Where Used

- [`pauseRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-pauserecording.md)
- [`resumeRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-resumerecording.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-base-publishevent.md)

## Parameters

| Field                   | Type                                                | Description                                                                                                                                        |
| ----------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                   | object                                              | The recording toggle result.                                                                                                                       |
| param.isRecordingPaused | boolean                                             | Indicates whether the recording is paused.                                                                                                         |
| param.call              | [PhoneCall](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecall.md) | The call associated with this result.                                                                                                              |
| param.contactId         | string                                              | For multiparty or consult calls, pass the `callId` as part of `contactId`, so that Salesforce can determine which call is being paused or resumed. |
| param.initialContactId  | string                                              | Not needed for Service Cloud Voice with Partner Telephony.                                                                                         |
| param.instanceId        | string                                              | Not needed for Service Cloud Voice with Partner Telephony.                                                                                         |
| param.region            | string                                              | Not needed for Service Cloud Voice with Partner Telephony.                                                                                         |
