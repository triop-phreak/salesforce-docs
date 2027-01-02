---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 804ff232d5c5d8fe7f1c503d6c4a3eaf1ef0b83e25255f51112d0a69fdcedd19
title: Get Started
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byob/guides/get-started.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byob/guide/get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52ff1632d6e5e510f4b1b2dfcf8bc6c80075813c6af61ac86f449940a35c8064
products:
  - Digital Engagement
---
# Get Started

Bring Your Own Bot (BYOB) APIs integrate third-party messaging bots with Enhanced Messaging channels. This guide provides the steps to enable Bring Your Own Bot for Messaging.

**note:** Bring Your Own Bot (BYOB) is designed to integrate third-party or custom bots into the Service Cloud platform for automated customer engagement within messaging conversations. This feature is intended solely for bot-to-customer interactions and does not constitute a general-purpose AI or conversational tool. The integration doesn't support or permit the use of external reps or representatives operating outside the Salesforce Platform. The routing and handoff capabilities are limited to transfers between external bots and Salesforce-licensed service reps operating within Agentforce.

To get started, prepare your environment before you enable Bring Your Own Bot for Messaging.

- Make sure that you have the Agentforce Contact Center Digital SKU.
- Make sure that your org has the SCRT2 Integration User (`sfdc_scrt2`) permission set.
- Make sure that you can access the GitHub repository. You can access a sample implementation of the interactive Demo UI for API testing at [byo-demo-connector](https://github.com/salesforce-misc/byo-demo-connector).
- Enable Omni-Channel Settings. Make sure Omni-Channel settings are enabled for your org, and proper configuration of Omni-Channel routing is done. For more information, see [Enable and Configure Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&type=5).
- Configure a fallback queue. Make sure a fallback queue is configured for Omni-Channel flows to catch conversations if routing is unsuccessful. For more information, see [Routing Work with Omni-Channel Fallback Mode](https://help.salesforce.com/s/articleView?id=002186102&type=1).

## Next Steps

After you understand the BYOB feature and prepare your environment, review the [BYOB Setup Entities](https://developer.salesforce.com/docs/service/messaging-byob/references/byob-reference/byob-setup-entities.html). Then integrate your bot with Service Cloud, starting with [Step 1: Create an External Client App and Configure Policies](https://developer.salesforce.com/docs/service/messaging-byob/guide/create-external-client-app.md).

**See Also**

- _Interaction Service API:_ [Get Started](https://developer.salesforce.com/docs/service/interaction-service-api/guide/get-started.html)
- [Interaction Service APIs (GitHub)](https://github.com/salesforce-misc/interaction-service-apis)
- _Interaction Service API:_ [Generate an Access Token](https://developer.salesforce.com/docs/service/interaction-service-api/guide/authorization.html)
- _Interaction Service API:_ [Route a Conversation](https://developer.salesforce.com/docs/service/interaction-service-api/references/interaction-service-reference/api-route.html)
