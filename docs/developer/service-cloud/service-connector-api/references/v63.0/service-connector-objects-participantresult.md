---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68d2f31e7caf131c90fc3d5924e2a1fbbf8d006b7c455735b360c03ff9400c5d
title: ParticipantResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-participantresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-participantresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a27db1064a4e9c374d6a0a0192b73cf01f0914a623b5d1ee3c46a29047a811d1
products:
  - Service Cloud
---

# ParticipantResult

Represents the result for the `addParticipant()` function.

## Constructor

`new ParticipantResult(initialCallHasEnded, callInfo, phoneNumber, callId)`

## Functions Where Used

- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-addparticipant.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-base-publishevent.md)

## Parameters

| Field               | Type     | Description                                                             |
| ------------------- | -------- | ----------------------------------------------------------------------- |
| initialCallHasEnded | boolean  | The parent call value for `callAttributes.initialCallHasEnded`.         |
| callInfo            | CallInfo | Call info for the transfer call using key value pairs in a JSON object. |
| phoneNumber         | string   | Phone number of the new participant.                                    |
| callId              | string   | Optional. New transfer call ID.                                         |
