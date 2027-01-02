---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5619295fc015c27b55cde6d8b785a0588feb4235cd437da57bdb8a5e0b5396d1
title: ParticipantResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-participantresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-participantresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03ca0439b8f1d6dae64affc872be9faaf6f4db9928910b43ef81df7c9d58de56
products:
  - Service Cloud
---

# ParticipantResult

Represents the result for the `addParticipant()` function.

## Constructor

`new ParticipantResult(initialCallHasEnded, callInfo, phoneNumber, callId)`

## Functions Where Used

- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-addparticipant.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-base-publishevent.md)

## Parameters

| Field               | Type     | Description                                                             |
| ------------------- | -------- | ----------------------------------------------------------------------- |
| initialCallHasEnded | boolean  | The parent call value for `callAttributes.initialCallHasEnded`.         |
| callInfo            | CallInfo | Call info for the transfer call using key value pairs in a JSON object. |
| phoneNumber         | string   | Phone number of the new participant.                                    |
| callId              | string   | Optional. New transfer call ID.                                         |
