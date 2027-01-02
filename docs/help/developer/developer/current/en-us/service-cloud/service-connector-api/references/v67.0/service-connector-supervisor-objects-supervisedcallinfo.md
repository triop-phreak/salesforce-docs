---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdb4b57b4c7c186bdb1faf6f03a01d490a5bf418ed5776abdc98c4f832b489b0
title: SupervisedCallInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-supervisor-objects-supervisedcallinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-objects-supervisedcallinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95c40fce17c6f2b77b0399500d224ac855557551f3701d10e4e75ca3f9929b00
products:
  - Service Cloud
---

# SupervisedCallInfo

Represents information about a supervised call.

## Constructor

`new SupervisedCallInfo(param)`

## Functions Where Used

- [`supervisorBargeIn()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-api-supervisorbargein.md)

## Parameters

| Field                | Type    | Description                                                                                         |
| -------------------- | ------- | --------------------------------------------------------------------------------------------------- |
| param                | object  | Information about the supervised call.                                                              |
| param.callId         | string  | Required. The unique vendor call ID.                                                                |
| param.voiceCallId    | string  | The unique voice call ID (`voiceCallId`).                                                           |
| param.callType       | string  | The type of call. Possible values: `Inbound`, `Outbound`, `Callback`, `AddParticipant`, `Transfer`. |
| param.from           | string  | The phone number in the "From" field of the call for inbound calls.                                 |
| param.to             | string  | The phone number in the "To" field of the call for outbound calls.                                  |
| param.supervisorName | string  | The name of the supervisor who is barging in to the call. The name is shown to the supervised rep.  |
| param.isBargedIn     | boolean | Indicates whether the supervisor has barged in (true) or is listening in (false) to the call.       |
