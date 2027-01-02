---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09c8db2e39285b5793cdefaeef30b80b81f1a3aa316a96dd2ae2dc921c2f9dbe
title: addParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-addparticipant.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-addparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8541786ad0517a72ca1859d007d2a71f33c8947789634dd9a8e7072a8df19b5a
products:
  - Service Cloud
---

# addParticipant

Add a participant to a call.

## Signature

**note:** As with outbound calls, you must create a voice call when adding a new participant. To learn more, see [Create Voice Call API](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_rest_voicecalls_create.htm).

`addParticipant(contact, call) → Promise.<ParticipantResult>`

**Returns:** [ParticipantResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-participantresult.md) — Represents the result for the `addParticipant()` function.

## Parameters

| Field           | Type      | Description                                             |
| --------------- | --------- | ------------------------------------------------------- |
| contact         | Contact   | The contact to add.                                     |
| call            | PhoneCall | The call to be accepted.                                |
| isBlindTransfer | boolean   | Indicates whether this participant is a blind transfer. |
