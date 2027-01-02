---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be2a32898b60e7fbfa3e0faa80d8ab5e863ae6f23e62f8f43c8b9da2d343cb76
title: PhoneCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-phonecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-phonecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea8e1705165b5b19e3b95311b95ddb3c890f01351f254ce999616ff29d3fb907
products:
  - Service Cloud
---

# PhoneCall

Represents information about a phone call.

## Constructor

`new PhoneCall(param)`

## Objects Where Used

- [`CallResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-callresult.md)
- [`HangupResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-hangupresult.md)
- [`RecordingToggleResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-recordingtoggleresult.md)

## Parameters

| Field                  | Type                                                                    | Description                                                                                                                                  |
| ---------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| param                  | object                                                                  | Parameters associated with a phone call.                                                                                                     |
| param.agentStatus      | string                                                                  | Optional. Status of the agent on the call.                                                                                                   |
| param.callAttributes   | [PhoneCallAttributes](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-phonecallattributes.md) | Attributes associated with the call. The values in this object are immutable and can’t be updated by the partner. See example below.         |
| param.callInfo         | CallInfo                                                                | Optional. Call info using key value pairs in a JSON object. See parameter description for [CallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-callinfo.md). |
| param.callType         | string                                                                  | Optional. The type of call. One of these values: `Inbound`, `Outbound`, `Callback`, `AddParticipant`, `Consult`.                             |
| param.closeCallOnError | boolean                                                                 | Optional. Whether the call was closed for an error.                                                                                          |
| param.contact          | Contact                                                                 | Optional. The call target or contact.                                                                                                        |
| param.phoneNumber      | string                                                                  | Optional. The phone number associated with this call; usually an external number.                                                            |
| param.reason           | string                                                                  | Optional. Reason for phone call.                                                                                                             |
| param.state            | string                                                                  | Optional. The state of the call. For example: ringing, connected, declined, failed.                                                          |

#### Example: `param.callAttributes`

```javascript
callAttributes: {
    voiceCallId: string,
    participantType: string,
    dialerType: string,
    parentId: string,
    hasSupervistorBargedIn: boolean,
    isAutoMergeOn: boolean,
    isConsultCall: boolean,
    isOnHold: boolean
}
```
