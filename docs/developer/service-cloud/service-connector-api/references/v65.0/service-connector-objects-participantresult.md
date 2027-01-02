---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7144088cfa2bb20c8b8b689ac3156d178ddd74ddca3c2c443dfa44c743929c6e
title: ParticipantResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-participantresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-participantresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90b7c6ee01a3a39c7ed3531d8aec38344f6defd1eddb422c693e0673ea4bae0c
products:
  - Service Cloud
---

# ParticipantResult

Represents the result for the `addParticipant()` function.

## Constructor

`new ParticipantResult(initialCallHasEnded, callInfo, phoneNumber, callId)`

## Functions Where Used

- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-addparticipant.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-base-publishevent.md)

## Parameters

| Field               | Type     | Description                                                             |
| ------------------- | -------- | ----------------------------------------------------------------------- |
| initialCallHasEnded | boolean  | The parent call value for `callAttributes.initialCallHasEnded`.         |
| callInfo            | CallInfo | Call info for the transfer call using key value pairs in a JSON object. |
| phoneNumber         | string   | Phone number of the new participant.                                    |
| callId              | string   | Optional. New transfer call ID.                                         |
