---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 825ab35de893b666e45cce62bd2028c8184eb531b07f5b674c9f548116f76824
title: addParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-addparticipant.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-addparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bd65681b12b61116dd75a33fb155437e8bdcbaddb8aaef04056c491d1410ae6
products:
  - Service Cloud
---

# addParticipant

Add a participant to a call.

**note:** As with outbound calls, you must create a voice call when adding a new participant. To learn more, see [Create Voice Call API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm).

## Signature

`addParticipant(contact, parentCall, isBlindTransfer) → Promise.<ParticipantResult>`

**Returns:** [ParticipantResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-participantresult.md) — Represents the result for the `addParticipant()` function.

## Parameters

| Field           | Type      | Description                                             |
| --------------- | --------- | ------------------------------------------------------- |
| contact         | Contact   | The contact to add.                                     |
| parentCall      | PhoneCall | The existing parent call.                               |
| isBlindTransfer | boolean   | Indicates whether this participant is a blind transfer. |
