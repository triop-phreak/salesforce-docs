---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7242e3457ce281b46d332ff2068877777aa660ca8078ae20bf1cf799af4e5e4
title: Einstein Bots and Agentforce Service Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_create_agent_from_bot.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_create_agent_from_bot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49d45763f349bb0228843451f7881dc737292b7d760a9b81d848907ca3fbb6a4
description: Learn how Einstein Bots and Agentforce Service Agents compare, how the Upgrade Agent tool works, and what to consider when upgrading your bots.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Einstein Bots and Agentforce Service Agents

Learn how Einstein Bots and Agentforce Service Agents compare, how the Upgrade Agent tool works, and what to consider when upgrading your bots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or Agentforce 1 Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To use enhanced Messaging channels with AI agents, <a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">see required editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Starting August 17, 2026, Einstein Bots is in Maintenance Mode. Existing Einstein Bots continue to be supported and can be used after August 17, 2026. However, no new features or enhancements will be added, and we recommend using Agentforce for new AI agent implementations. See [Upgrade Bots to Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_create.htm&type=5&language=en_US) and [Learn about Agentforce](https://trailhead.salesforce.com/content/learn/trails/design-and-implement-ai-agents-with-agentforce).

- **[Get to Know Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_about.htm&release=264.0.0&type=5)**  
    Agentforce Service Agent autonomously handles service tasks and customer interactions. Learn about it and the features it leverages.
- **[Compare Einstein Bots with Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_compare.htm&release=264.0.0&type=5)**  
    Einstein Bots and Agentforce Service Agent are similar in some ways and different in others. Compare their features, conversational building blocks, and availability.
- **[How the Upgrade Agent Tool Works](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_how_it_works.htm&release=264.0.0&type=5)**  
    The Upgrade Agent tool analyzes your Einstein Bot's dialogs, intents, and action steps to generate an Agentforce Service Agent. The tool creates subagents based on grouped dialogs with similar intents, and generates agent actions from bot action steps.
- **[Considerations](https://help.salesforce.com/s/articleView?id=service.bots_service_agent_from_bot_considerations.htm&release=264.0.0&type=5)**  
    Review considerations for using the Upgrade Agent tool to upgrade Einstein Bots to Agentforce Service Agent.
- **[Upgrade an Einstein Bot to an Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_create.htm&release=264.0.0&type=5)**  
    Use the Upgrade Agent tool on Agentforce Labs to convert an Einstein Bot to a new Agentforce Service Agent. The tool creates the new agent separately, so your existing bot remains available while you review and configure the new agent.
- **[Connect Your AI Agent to Customer Channels](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_connect_channels.htm&release=264.0.0&type=5)**  
    Connect Agentforce Service agents to enhanced Messaging channels. If your bot is connected to enhanced Messaging channels, you can connect your agent to your bot’s channels and Omni-Channel flows. Before connecting your Agentforce Service Agent to channels, activate it.
- **[Transfer Conversations from an Enhanced Bot to an Agentforce Service Agent](https://help.salesforce.com/s/articleView?id=service.bots_service_asa_transfer_conversation.htm&release=264.0.0&type=5)**  
    Transfer conversations from an enhanced bot to an AI agent with an Omni-Channel flow. You can save time and resources by routing customers to the point of contact that fits their use case best—whether that’s a simple self-service bot, AI agent, or service rep. For example, an Einstein bot can greet customers, resolve common inquiries, verify customer information, and filter spam messages. When a customer’s intent is complex, sensitive, or requires more personalization, the bot can transfer the conversation to an Agentforce Service agent.

#### See Also

- [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US)
- [Salesforce AI Use Case Library](https://www.salesforce.com/artificial-intelligence/use-cases/)