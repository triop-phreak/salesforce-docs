---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40ec17271d254114719f96aec9c3cf9bc48343d18496c83c2723b14d507a8b38
title: PhoneCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-phonecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-phonecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3c1e2455febe7a7e08ae709350d343cc91478391659cea4ac7a81d5516a3c3d
products:
  - Service Cloud
---

# PhoneCall

Represents information about a phone call.

## Constructor

`new PhoneCall(param)`

## Objects Where Used

- [`CallResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-callresult.md)
- [`HangupResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-hangupresult.md)
- [`RecordingToggleResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-recordingtoggleresult.md)

## Parameters

| Field                  | Type                                                                    | Description                                                                                                                                                                         | Required |
| ---------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| param                  | object                                                                  | Parameters associated with a phone call.                                                                                                                                            |          |
| param.agentStatus      | string                                                                  | Optional. Status of the rep on the call.                                                                                                                                            |          |
| param.agentARN         | string                                                                  | Optional. Amazon Resource Name (ARN) identifying the rep in the telephony system.                                                                                                   | No       |
| param.callAttributes   | [PhoneCallAttributes](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-phonecallattributes.md) | Attributes associated with the call. The values in this object are immutable and can’t be updated by the partner. See example below.                                                |          |
| param.callId           | string                                                                  | The unique identifier for the phone call. This ID is used to track and manage the call within the system.                                                                           | Yes      |
| param.callInfo         | [CallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-callinfo.md)                       | Optional. See parameter description for [CallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-callinfo.md).                                                                                          |          |
| param.callType         | string                                                                  | Optional. The type of call. One of these values: `Inbound`, `Outbound`, `Callback`, `AddParticipant`, `Consult`.                                                                    |          |
| param.closeCallOnError | boolean                                                                 | Optional. Whether the call was closed for an error.                                                                                                                                 |          |
| param.connectionId     | string                                                                  | Optional. An identifier for a call leg. By default, the connectionId value is the same as callId. Telephony providers other than Amazon Connect don’t need to set the connectionId. |          |
| param.contact          | Contact                                                                 | Optional. The call target or contact.                                                                                                                                               |          |
| param.phoneNumber      | string                                                                  | Optional. The phone number associated with this call; usually an external number.                                                                                                   |          |
| param.reason           | string                                                                  | Optional. Reason for phone call.                                                                                                                                                    |          |
| param.state            | string                                                                  | Optional. The state of the call. For example: ringing, connected, declined, failed.                                                                                                 |          |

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
