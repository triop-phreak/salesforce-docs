---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c8dacaa923e3cc9a66590bae23cb77e50841b6fbf89c04f75db79482a7944c6
title: RecordingToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-recordingtoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-recordingtoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ea954ffe6a8c24720054a724f00a1c9f261949bf7ef2e47e77927af0136b9d0
products:
  - Service Cloud
---

# RecordingToggleResult

Represents the result when toggling the recording for a call.

## Constructor

`new RecordingToggleResult(param)`

## Functions Where Used

- [`pauseRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-pauserecording.md)
- [`resumeRecording()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-resumerecording.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-base-publishevent.md)

## Parameters

| Field                   | Type      | Description                                                |
| ----------------------- | --------- | ---------------------------------------------------------- |
| param                   | object    | The recording toggle result.                               |
| param.isRecordingPaused | boolean   | Indicates whether the recording is paused.                 |
| param.call              | PhoneCall | The call associated with this result.                      |
| param.contactId         | string    | Not needed for Service Cloud Voice with Partner Telephony. |
| param.initialContactId  | string    | Not needed for Service Cloud Voice with Partner Telephony. |
| param.instanceId        | string    | Not needed for Service Cloud Voice with Partner Telephony. |
| param.region            | string    | Not needed for Service Cloud Voice with Partner Telephony. |
