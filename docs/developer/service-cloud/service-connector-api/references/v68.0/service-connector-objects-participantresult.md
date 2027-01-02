---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1e547b256a90fd414f974c833a4282ed31d0c189a96dad81888989b4e29fc8d
title: ParticipantResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-participantresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-participantresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb26775f26225ded26dde37aabdf0e5aa3a811cbac2ea55b54496cc1de1bd11c
products:
  - Service Cloud
---

# ParticipantResult

Represents the result for the `addParticipant()` function.

## Constructor

`new ParticipantResult(initialCallHasEnded, callInfo, phoneNumber, callId)`

## Functions Where Used

- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-addparticipant.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.md)

## Parameters

| Field               | Type     | Description                                                             |
| ------------------- | -------- | ----------------------------------------------------------------------- |
| initialCallHasEnded | boolean  | The parent call value for `callAttributes.initialCallHasEnded`.         |
| callInfo            | CallInfo | Call info for the transfer call using key value pairs in a JSON object. |
| phoneNumber         | string   | Phone number of the new participant.                                    |
| callId              | string   | Optional. New transfer call ID.                                         |
