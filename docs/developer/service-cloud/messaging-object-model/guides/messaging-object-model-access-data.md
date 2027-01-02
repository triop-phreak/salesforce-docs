---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8242476f65622283fa6bee31c338dd0652593efec75a0700e98b0aa0f0ae2f83
title: Access Conversation Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-object-model/guides/messaging-object-model-access-data.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model-access-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ce72511fdb9f5bd8bf225e8464064cd8d350b9e3e330950cc913ef8f5c35729
products:
  - Digital Engagement
---
# Access Conversation Data

The data for enhanced conversations in Salesforce are saved in on-platform and off-platform objects. Refer to the [Messaging Object Model](https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model.md) to see which type of data is stored in on-platform versus off-platform objects. We provide tools to help you query, report on, or export this information regardless of where it’s stored.

## Access On-Platform Data

All on-platform conversation objects are queryable using SOQL, and many are also available through Salesforce standard reporting. For help setting up reports that you can use to track response time, handle time, and other KPIs, see [Report on Messaging Activity in Service Cloud](https://help.salesforce.com/s/articleView?id=service.messaging_reporting.htm).

## Access Off-Platform Data

Off-platform data, such as the actual messages exchanged in a conversation, is not available through SOQL or standard reporting.

There are three supported ways to access off-platform data:

### Access Conversation Data via API

Salesforce provides two APIs for accessing conversation data: the newer [Conversation Data GET API](https://developer.salesforce.com/docs/service/conversation-data-api/references/conversation-data-api-reference?meta=getConversationEntries) and the [Conversation Entries Connect Rest API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversation_entries.htm). This section will detail the differences between these APIs and outline their respective limitations for retrieving conversation data.

#### Access Conversation Actions

To retrieve the actions performed on conversation entries, such as reactions, translations, and read or delivery acknowledgements, use the [Get Conversation Actions](https://developer.salesforce.com/docs/service/conversation-data-api/references/conversation-data-api-reference?meta=getConversationActions) endpoint of the Conversation Data API. Each request returns the actions for one or more entries in a single conversation. For a list of fields, see [ConversationAction Schema (Off Platform)](https://developer.salesforce.com/docs/service/messaging-object-model/references/messaging-object-model-conversationAction/messaging-object-model-conversationaction.html).

#### Considerations for Accessing Conversation Data

When choosing an API for your integration, keep the following timing and availability factors in mind. Both the Conversation Data GET API and the Connect REST API provide near real-time access to conversation data as it is generated. However, voice call entries are only associated with the voice call record after the call ends. Therefore, you may not be able to retrieve conversation entries for voice calls until the call has concluded.

#### Differences Between our New Conversation Data GET API and the Connect REST API.

The [Conversation Data GET API](https://developer.salesforce.com/docs/service/conversation-data-api/references/conversation-data-api-reference?meta=getConversationEntries) is planned to eventually replace the legacy [Connect REST API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversation_entries.htm). While no end-of-support date has been set for the Connect API, we strongly recommend building all new data access integrations using this new GET API.

The Conversation Data GET API provides a key functional advantage that it returns the full conversation entry payload, including all conversation entry types (such as rich content, URLs, bot messages, bot selections, etc.) that the legacy Connect API omits. Transcripts returned via the Connect REST API are text-only, so they don’t include rich content or bot messages.

The rate limits for these APIs also differ. The [Conversation Data GET API rate limit](https://developer.salesforce.com/docs/service/conversation-data-api/guides/rate-limits.md) is currently 90 requests per user per minute. In contrast, the [Connect REST API rate limit](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm#Total%20API%20Request%20Allocations) varies by organization but is generally higher and is evaluated over a 24-hour period rather than per minute. Please note that while the Connect API limit is currently higher, there are plans to increase the rate limit for the Conversation Data GET API in the future to meet enterprise requirements.

### Sync Conversation Data to Data Cloud

Sync your off-platform conversation data to Data Cloud. After off-platform conversation data is synced to Data Cloud, you can:

- Analyze your messages using Data Cloud Reports.
- Export the data programmatically via Data Cloud APIs.

While our direct APIs are ideal for near real-time access to individual records, Data Cloud is better suited for exporting large batches or chunks of data at once. Note that it can take up to an hour for conversation data to become visible in Data Cloud.

Conversation data uses a minimal amount of Data Cloud capacity. If your Salesforce edition includes free Data Cloud, in many cases, the capacity used to store your off-platform conversation data comfortably fits within the limits of the free tier.

To sync off-platform conversation data to Data Cloud:

1. Enable access to conversation transcripts in Data Cloud. See [Analyze Conversation Transcripts in Data Cloud](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_analyze.htm) for steps on how to enable access.
2. [Create Data Streams for Conversation Transcripts](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_data_streams.htm).

We strongly recommend using Data Cloud for bulk export use cases because it lacks the limitations that exist with our APIs, such as having to fetch each conversation 1 by 1, and its use for conversation data comes at no additional cost for most customers.

### Download Conversation Data Using the Bulk Export Tool

To download all of your conversation data from all time, the [bulk export tool](https://help.salesforce.com/s/articleView?id=service.Conversation_transcript_export_1.htm) is the best option. The tool performs a complete export of message data and can only be used once every 7 days. The tool is best used for archival or compliance use cases and not frequent syncing.

**See Also**

- [Messaging Object Model](https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model.md)
- [On-Platform vs. Off-Platform Messaging Objects](https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model-on-off-platform.md)
- _Connect REST API Developer Guide:_ [Conversation Entries](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_conversation_entries.htm)
- _Salesforce Help:_ [Service Cloud Messaging Limits and Considerations](https://help.salesforce.com/s/articleView?id=service.livemessage_limitations.htm)
- _Salesforce Help:_ [Export Conversation Transcripts](https://help.salesforce.com/s/articleView?id=service.Conversation_transcript_export_1.htm)
- _Knowledge Article:_ [Data Cloud: Access and Provisioning](https://help.salesforce.com/s/articleView?id=000396444&type=1)
