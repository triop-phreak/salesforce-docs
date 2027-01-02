---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3543ac65ca58b64b0af4f7860627199cc7c6b743a983cb47817f2c6fcdeae07c
title: PhoneCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-phonecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d92459f5814c444718cd5a6dd58acd428c739e1578add25ca29cca1e3d0d0dc8
products:
  - Service Cloud
---

# PhoneCall

Represents information about a phone call.

## Constructor

`new PhoneCall(param)`

## Objects Where Used

- [`CallResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-callresult.md)
- [`HangupResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-hangupresult.md)
- [`RecordingToggleResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-recordingtoggleresult.md)

## Parameters

| Field                  | Type                                                                    | Description                                                                                                                                                                         | Required |
| ---------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| param                  | object                                                                  | Parameters associated with a phone call.                                                                                                                                            |          |
| param.agentStatus      | string                                                                  | Optional. Status of the rep on the call.                                                                                                                                            |          |
| param.agentARN         | string                                                                  | Optional. Amazon Resource Name (ARN) identifying the rep in the telephony system.                                                                                                   | No       |
| param.callAttributes   | [PhoneCallAttributes](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecallattributes.md) | Attributes associated with the call. The values in this object are immutable and can’t be updated by the partner. See example below.                                                |          |
| param.callId           | string                                                                  | The unique identifier for the phone call. This ID is used to track and manage the call within the system.                                                                           | Yes      |
| param.callInfo         | [CallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-callinfo.md)                       | Optional. Call info using key value pairs in a JSON object.                                                                                                                         |          |
| param.callType         | string                                                                  | Optional. The type of call. One of these values: `Inbound`, `Outbound`, `Callback`, `AddParticipant`, `Consult`.                                                                    |          |
| param.closeCallOnError | boolean                                                                 | Optional. Whether the call was closed for an error.                                                                                                                                 |          |
| param.connectionId     | string                                                                  | Optional. An identifier for a call leg. By default, the connectionId value is the same as callId. Telephony providers other than Amazon Connect don’t need to set the connectionId. |          |
| param.contact          | [Contact](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-contact.md)                         | Optional. The call target or contact.                                                                                                                                               |          |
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
