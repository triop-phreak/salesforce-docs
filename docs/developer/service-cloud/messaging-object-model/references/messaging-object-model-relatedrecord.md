---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0944743deb6d1979d64a719e8c027d6f1f40ff3bb52c156246697d7b063a9cd7
title: RelatedRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-object-model/references/messaging-object-model-relatedrecord.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-object-model/references/mob-reference2/messaging-object-model-relatedrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55b20512a3ecefef893c69cbca251c750f4893da718d0970ce152381c91466a0
products:
  - Digital Engagement
---
# RelatedRecord

Represents the link between a ConversationEntry record and another record, such as a VoiceCall record, or a MessagingSession record, or another ConversationEntry record. RelatedRecord is an off-platform object.

## Fields

| Field                  | Details                                                                                                                                                                                                                                                                                                                               |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| conversation_entity_id | **Type**<br>Reference<br><br>**Description**<br>The ID of the conversation entry.<br><br>**Relationship Type**<br>Lookup<br><br>**Refer To**<br>Conversation                                                                                                                                                                          |
| record_id              | **Type**<br>Reference<br><br>**Description**<br>The ID of the record that links this conversation entry to the other record, such as a VoiceCall record, a MessagingSession record, or another ConversationEntry record.<br><br>**Relationship Type**<br>Lookup<br><br>**Refer To**<br>ConversationEntry, MessagingSession, VoiceCall |
| created_at             | **Type**<br>DateTime<br><br>**Description**<br>The date and time when the record was created.                                                                                                                                                                                                                                         |
| org_id                 | **Type**<br>Text<br><br>**Description**<br>The Salesforce Org ID associated with the record.                                                                                                                                                                                                                                          |

## See Also

- [Off-Platform Messaging Objects](https://developer.salesforce.com/docs/service/messaging-object-model/references/mob-reference2/messaging-object-model-off-platform-schemas.md)
- [ConversationEntry Schema (Off Platform)](https://developer.salesforce.com/docs/service/messaging-object-model/references/messaging-object-model-conversationEntry/messaging-object-model-conversationentry.html)
- _Object Reference for the Salesforce Platform_: [VoiceCall](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm)
- _Object Reference for the Salesforce Platform_: [MessagingSession](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingsession.htm)
