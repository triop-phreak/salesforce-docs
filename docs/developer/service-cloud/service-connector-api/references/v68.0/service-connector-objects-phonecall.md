---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce8e12a7252e8c3879b52d0d5565dd5396fac04f51d6bd1eecef39e8d102111e
title: PhoneCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-phonecall.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-phonecall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 404967085ed39459aee1f022b67d1bc9925ace93e24c8f5e14bf6d7c92c5f989
products:
  - Service Cloud
---

# PhoneCall

Represents information about a phone call.

## Constructor

`new PhoneCall(param)`

## Objects Where Used

- [`CallResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callresult.md)
- [`HangupResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-hangupresult.md)
- [`RecordingToggleResult`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-recordingtoggleresult.md)

## Parameters

| Field                  | Type                                                                    | Description                                                                                                                                                                         |
| ---------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param                  | object                                                                  | Parameters associated with a phone call.                                                                                                                                            |
| param.agentStatus      | string                                                                  | Optional. Status of the rep on the call.                                                                                                                                            |
| param.agentARN         | string                                                                  | Optional. Amazon Resource Name (ARN) identifying the rep in the telephony system. Required: No                                                                                      |
| param.callAttributes   | [PhoneCallAttributes](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-phonecallattributes.md) | Attributes associated with the call. The values in this object are immutable and can’t be updated by the partner. See example below.                                                |
| param.callId           | string                                                                  | The unique identifier for the phone call. This ID is used to track and manage the call within the system.                                                                           |
| param.callInfo         | CallInfo                                                                | Optional. Call info using key value pairs in a JSON object.                                                                                                                         |
| param.callType         | string                                                                  | Optional. The type of call. Possible values: `Inbound`, `Outbound`, `Callback`, `AddParticipant`, `Consult`.                                                                        |
| param.closeCallOnError | boolean                                                                 | Optional. Whether the call was closed for an error.                                                                                                                                 |
| param.connectionId     | string                                                                  | Optional. An identifier for a call leg. By default, the connectionId value is the same as callId. Telephony providers other than Amazon Connect don’t need to set the connectionId. |
| param.contact          | Contact                                                                 | Optional. The call target or contact.                                                                                                                                               |
| param.phoneNumber      | string                                                                  | Optional. The phone number associated with this call; usually an external number.                                                                                                   |
| param.reason           | string                                                                  | Optional. Reason for phone call.                                                                                                                                                    |
| param.state            | string                                                                  | Optional. The state of the call. For example: ringing, connected, declined, failed.                                                                                                 |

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
