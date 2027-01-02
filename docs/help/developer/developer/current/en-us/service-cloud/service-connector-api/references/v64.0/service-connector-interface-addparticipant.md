---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9dce7271c8d0e62fa5ab61918bff4cad1d7a067986926893d282b258ddb3b83
title: addParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-addparticipant.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-addparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba851c03d57ee6c0610b25388f79c807459c05b8fb61e20e2e0556ad2918f851
products:
  - Service Cloud
---

# addParticipant

Add a participant to a call.

## Signature

**note:** As with outbound calls, you must create a voice call when adding a new participant. To learn more, see [Create Voice Call API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm).

`addParticipant(contact, parentCall, isBlindTransfer) → Promise.<ParticipantResult>`

**Returns:** [ParticipantResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-participantresult.md) — Represents the result for the `addParticipant()` function.

## Parameters

| Field           | Type      | Description                                             |
| --------------- | --------- | ------------------------------------------------------- |
| contact         | Contact   | The contact to add.                                     |
| parentCall      | PhoneCall | The existing parent call.                               |
| isBlindTransfer | boolean   | Indicates whether this participant is a blind transfer. |
