---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53a53f54509396a2a15a70bed77a6e1366e81944b7ddc3966bf216536a6f0c83
title: Bring Your Own Bot for Messaging Release Notes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byob/guides/release-notes.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byob/guide/release-notes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09a434de473a8db957fa69d9d06dd1eae89d5520eb2854a8e85c1d8faed6df8f
products:
  - Digital Engagement
---
# Bring Your Own Bot for Messaging Release Notes

This section describes recent changes that have been made to this guide. To see the latest feature updates for Bring Your Own Bot (BYOB), visit [Bring Your Own Bot release notes](https://help.salesforce.com/s/articleView?id=release-notes.rn_messaging_byob.htm).

## Updates for Summer ’26

- Published the Bring Your Own Bot for Messaging guide with the initial integration workflow. See [Get Started](https://developer.salesforce.com/docs/service/messaging-byob/guide/get-started.md) and [Integrate Your Bot with Service Cloud](https://developer.salesforce.com/docs/service/messaging-byob/guide/integrate-your-bot.md).
- Added [Bring Your Own Bot Setup Entities](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/byob-setup-entities.html) documentation, including `ExtConvParticipantIntegDef` and `ExternalConversationBotDef`.
- Added BYOB sample payloads to the following Interaction Service APIs:
  - [Send a Message Through a Chatbot](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-conversationEntry-post.html), including typing started and typing stopped indicators.
  - [Retrieve Conversation Entries](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-conversationEntry-get.html).
  - [Update an AgentWork Record](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-agentWork-patch.html) for bot Accept, Decline, and Close actions.
  - [Route a Conversation](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-route.html) for BYOB Initial routing with flow and Transfer to queue scenarios.
  - [Register Capabilities](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-capabilities.html) for `StaticContentMessage`, `ChoicesResponseMessage`, and `FormResponseMessage`.
