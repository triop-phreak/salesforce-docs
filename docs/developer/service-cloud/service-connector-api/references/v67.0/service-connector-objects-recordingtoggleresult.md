---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86acbae5623896139b42a1f536f478139b53b6f7a56376f11cf4eb8836919a68
title: RecordingToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-recordingtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-recordingtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5122eda0601bdb7ac34e2f6ad97217712be6c41c45f1bd321f35e40a20f72ce2
products:
  - Service Cloud
---

# RecordingToggleResult

Represents the result when toggling the recording for a call.

## Constructor

`new RecordingToggleResult(param)`

## Functions Where Used

- [`pauseRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-pauserecording.md)
- [`resumeRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-resumerecording.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-base-publishevent.md)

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
