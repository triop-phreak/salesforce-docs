---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 544cde10dc7a982e9e05d0df2b137697f910a5a58c70cc0f97abf488064d1ad2
title: SupervisedCallInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-supervisor-objects-supervisedcallinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-objects-supervisedcallinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50363358abac55fa4b54a54b5683cb162b68ba173b0ec02de5aa1c019e3dbbe2
products:
  - Service Cloud
---

# SupervisedCallInfo

Represents information about a supervised call.

## Constructor

`new SupervisedCallInfo(param)`

## Functions Where Used

- [`supervisorBargeIn()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-api-supervisorbargein.md)

## Parameters

| Field                | Type    | Description                                                                                                 |
| -------------------- | ------- | ----------------------------------------------------------------------------------------------------------- |
| param                | object  | Information about the supervised call.                                                                      |
| param.callId         | string  | Required. The unique vendor call ID.                                                                        |
| param.voiceCallId    | string  | The unique voice call ID (`voiceCallId`).                                                                   |
| param.callType       | string  | The type of call. Possible values include: `Inbound`, `Outbound`, `Callback`, `AddParticipant`, `Transfer`. |
| param.from           | string  | The phone number in the "From" field of the call for inbound calls.                                         |
| param.to             | string  | The phone number in the "To" field of the call for outbound calls.                                          |
| param.supervisorName | string  | The name of the supervisor who is barging in to the call. The name is shown to the supervised agent.        |
| param.isBargedIn     | boolean | Indicates whether the supervisor has barged in (true) or is listening in (false) to the call.               |
