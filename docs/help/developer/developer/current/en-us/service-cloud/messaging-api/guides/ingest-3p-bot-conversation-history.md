---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da10905b717c2986c3c2ec86a56030ceaa0f49876dfcffe6adcbf0aa111657b2
title: Configure Your Deployment to Ingest Third-Party Bot Conversation History
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-api/guides/ingest-3p-bot-conversation-history.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-api/guide/ingest-3p-bot-conversation-history.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 091569efae25ce611d9af28a4e10d8cfce3995fc6ffafd50b9f17eedd8013854
products:
  - Digital Engagement
---
# Configure Your Deployment to Ingest Third-Party Bot Conversation History

The [Conversation History API](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-conversationHistory.html) ingests the conversation history between an end user and a third-party bot into the service console. This is useful when you have third-party bots helping customers with their queries before escalating the conversation to a service rep. For sessions that get escalated, service reps can see the conversation history and resolve queries faster. For sessions that are resolved by the bots and aren’t escalated, this information can be used for data collection and usage metrics purposes. You can use the same API to ingest attachment history by uploading the attachment to [Salesforce Files](https://help.salesforce.com/s/articleView?id=experience.collab_salesforce_files_parent.htm) and generating a shareable link.

This API is available in version 63.0 and later.

**See Also**

- _Interaction Service API_: [Send Historical Conversation Entries](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-conversationHistory.html)
- _GitHub_: [Interaction Service APIs](https://github.com/salesforce-misc/interaction-service-apis)
