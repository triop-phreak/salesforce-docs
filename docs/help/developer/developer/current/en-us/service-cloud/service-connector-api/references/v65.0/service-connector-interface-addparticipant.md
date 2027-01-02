---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85e588f9da36c882b808e902ae02f1c76a30bed44164abe21f84d28579fcd4f8
title: addParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-addparticipant.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-addparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cde4330c72942a9862bca56cd19972cba82410c069360059b86b17df3a77d954
products:
  - Service Cloud
---

# addParticipant

Add a participant to a call.

## Signature

**note:** As with outbound calls, you must create a voice call when adding a new participant. To learn more, see [Create Voice Call API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm).

`addParticipant(contact, parentCall, isBlindTransfer) → Promise.<ParticipantResult>`

**Returns:** [ParticipantResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-participantresult.md) — Represents the result for the `addParticipant()` function.

## Parameters

| Field           | Type      | Description                                             |
| --------------- | --------- | ------------------------------------------------------- |
| contact         | Contact   | The contact to add.                                     |
| parentCall      | PhoneCall | The existing parent call.                               |
| isBlindTransfer | boolean   | Indicates whether this participant is a blind transfer. |
