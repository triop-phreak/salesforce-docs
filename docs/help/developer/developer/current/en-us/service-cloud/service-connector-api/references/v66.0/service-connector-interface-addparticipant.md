---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67dfbece158c9159a4ca8e6225ffa3ad74fd8d5753d5230560c898fb9b4aa370
title: addParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-addparticipant.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-addparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6fb409d0963d996301ff554220d28999dcf29bede38f052dc780ef21b7a677e
products:
  - Service Cloud
---

# addParticipant

Add a participant to a call.

**note:** As with outbound calls, you must create a voice call when adding a new participant. To learn more, see [Create Voice Call API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm).

## Signature

`addParticipant(contact, parentCall, isBlindTransfer) → Promise.<ParticipantResult>`

**Returns:** [ParticipantResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-participantresult.md) — Represents the result for the `addParticipant()` function.

## Parameters

| Field           | Type      | Description                                             |
| --------------- | --------- | ------------------------------------------------------- |
| contact         | Contact   | The contact to add.                                     |
| parentCall      | PhoneCall | The existing parent call.                               |
| isBlindTransfer | boolean   | Indicates whether this participant is a blind transfer. |
