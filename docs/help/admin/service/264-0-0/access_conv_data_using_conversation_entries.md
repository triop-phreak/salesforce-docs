---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3b5e14d25e3efb5f6835122ba532def5b043143aefb8baf6272b5ef8bdee1b0
title: Get Conversation Data Using Connect REST API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/access_conv_data_using_conversation_entries.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.access_conv_data_using_conversation_entries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66806c90cc39f435b1ab4c7e1dc269b84206bb717fea4d13c1336a17e850b90c
description: This method is for programmatically fetching one specific transcript at a time and is primarily used by developers. You can use the Conversation Entries Connect REST API to access individual conversations and their associated conversation entries. It is ideal for building a custom component that displays a chat history on a case page or for showing a customer their past conversations in an external portal. It isn’t for bulk data extraction.
products:
  - Service Cloud
release: "264"
---
# Get Conversation Data Using Connect REST API

This method is for programmatically fetching one specific transcript at a time and is primarily used by developers. You can use the Conversation Entries Connect REST API to access individual conversations and their associated conversation entries. It is ideal for building a custom component that displays a chat history on a case page or for showing a customer their past conversations in an external portal. It isn’t for bulk data extraction.

For more information, see [Accessing Conversation Data](https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model-access-data.html).

## Considerations for Using Connect API

- **Rate Limits**: The API is limited to a certain number of calls per user, per hour. Attempting to pull thousands of records will quickly hit this limit. The default rate limit is 1,000 calls per application per user per hour. You can request an increase to this limit. If the limit is increased, the hourly restriction is removed, and calls will only be limited by the organization's much larger daily API limit.
- **Active Session Limits**: Each of your call to the Connect REST API marks the conversation as active, which is counted towards your organization’s [simultaneous active conversation limit](https://help.salesforce.com/s/articleView?id=service.livemessage_limitations.htm&type=5&language=en_US). If you exceed this limit, errors and disruptions can occur. To avoid this, it's crucial to minimize unnecessary or excessive calls.
- **Text-Only**: The API returns text-only transcripts. It doesn't include rich media like images or buttons.
- **No Bot Messages**: Messages sent by bots aren't included in the API response.
- Voice call entries aren’t tied to the voice call record until the call ends.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note The [Conversation Data GET Conversation Entries API](https://developer.salesforce.com/docs/service/conversation-data-api/references/conversation-data-api-reference?meta=getConversationEntries) is an alternative to the Connect REST API with fewer limitations. Use the Conversation Data GET API to fetch transcripts from all ConversationEntry types, including rich content, URLs, and bot messages.