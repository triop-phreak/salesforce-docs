---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3e07b5b9a632e768671af8b22ca23ebd11a71c17f38ee8abc6d61935165539a
title: ParticipantResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-participantresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-participantresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f2321fbe8106a0c7ef42dce964c94fb0cb46e23627da38bb3f73848f2ed837f
products:
  - Service Cloud
---

# ParticipantResult

Represents the result for the `addParticipant()` function.

## Constructor

`new ParticipantResult(initialCallHasEnded, callInfo, phoneNumber, callId)`

## Functions Where Used

- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-addparticipant.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-base-publishevent.md)

## Parameters

| Field               | Type                                              | Description                                                             |
| ------------------- | ------------------------------------------------- | ----------------------------------------------------------------------- |
| initialCallHasEnded | boolean                                           | The parent call value for `callAttributes.initialCallHasEnded`.         |
| callInfo            | [CallInfo](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-callinfo.md) | Call info for the transfer call using key value pairs in a JSON object. |
| phoneNumber         | string                                            | Phone number of the new participant.                                    |
| callId              | string                                            | Optional. New transfer call ID.                                         |
