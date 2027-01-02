---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6c65a78e9dc7f62d20e832693223cef71c9a0cc74ad1e08c43374b6af3d6570
title: RecordingToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-recordingtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-recordingtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca6077b1bd1ee9c07730e08ae46284dde1ef891b456a3d68cc770d6f63f5c6eb
products:
  - Service Cloud
---

# RecordingToggleResult

Represents the result when toggling the recording for a call.

## Constructor

`new RecordingToggleResult(param)`

## Functions Where Used

- [`pauseRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-pauserecording.md)
- [`resumeRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-resumerecording.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-base-publishevent.md)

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
