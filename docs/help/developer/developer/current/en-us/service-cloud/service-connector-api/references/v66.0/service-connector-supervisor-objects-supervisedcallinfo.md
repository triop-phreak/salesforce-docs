---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f97168fa8c0fea636d434355930c85cc2c81d84fe3c169a9730e1d2fff1866e
title: SupervisedCallInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-supervisor-objects-supervisedcallinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-objects-supervisedcallinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fc4569ec39b1a98e15bd18a6b14f9f0d8035e96a5dc588ec7795838ed4b52b4
products:
  - Service Cloud
---

# SupervisedCallInfo

Represents information about a supervised call.

## Constructor

`new SupervisedCallInfo(param)`

## Functions Where Used

- [`supervisorBargeIn()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-api-supervisorbargein.md)

## Parameters

| Field                | Type    | Description                                                                                                 |
| -------------------- | ------- | ----------------------------------------------------------------------------------------------------------- |
| param                | object  | Information about the supervised call.                                                                      |
| param.callId         | string  | Required. The unique vendor call ID.                                                                        |
| param.voiceCallId    | string  | The unique voice call ID (`voiceCallId`).                                                                   |
| param.callType       | string  | The type of call. Possible values include: `Inbound`, `Outbound`, `Callback`, `AddParticipant`, `Transfer`. |
| param.from           | string  | The phone number in the "From" field of the call for inbound calls.                                         |
| param.to             | string  | The phone number in the "To" field of the call for outbound calls.                                          |
| param.supervisorName | string  | The name of the supervisor who is barging in to the call. The name is shown to the supervised rep.          |
| param.isBargedIn     | boolean | Indicates whether the supervisor has barged in (true) or is listening in (false) to the call.               |
