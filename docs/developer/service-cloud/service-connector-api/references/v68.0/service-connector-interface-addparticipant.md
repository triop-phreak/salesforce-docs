---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5e40095afe4bef2c2aada3148e9b63adfabcc23e269c44a2422ae5e9f9ad152
title: addParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-addparticipant.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-addparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d9796e52e02f1e908ff22b33319c43dd1709bfd076caed047e202691ebfecee
products:
  - Service Cloud
---

# addParticipant

Add a participant to a call.

**note:** As with outbound calls, you must create a voice call when adding a new participant. To learn more, see [Create Voice Call API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm).

## Signature

`addParticipant(contact, parentCall, isBlindTransfer) → Promise.<ParticipantResult>`

**Returns:** [ParticipantResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-participantresult.md) — Represents the result for the `addParticipant()` function.

## Parameters

| Field           | Type      | Description                                             |
| --------------- | --------- | ------------------------------------------------------- |
| contact         | Contact   | The contact to add.                                     |
| parentCall      | PhoneCall | The existing parent call.                               |
| isBlindTransfer | boolean   | Indicates whether this participant is a blind transfer. |
