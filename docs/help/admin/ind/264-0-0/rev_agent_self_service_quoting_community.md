---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3b6a88a0ac61fcbe20adb6d8ff53a96ecec13c8854860fe4d1cc63ce61faab5
title: Agentforce for Self-Service Quoting Community
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_self_service_quoting_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_self_service_quoting_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf927f27610e6f22f0b3ea3335054e4f00dd044057aacf2fb0abf25a93695aa6
description: The Self-Service Quoting Community Agent handles the full B2B ordering lifecycle in one conversation. Verified buyers on your customer portal can find products, build quotes based on your pricing rules, and place orders without waiting for a sales rep. If a buyer needs help the agent can't give, it transfers the conversation to a live support queue and passes along the quote. The rep can then pick up right where the buyer left off.
products:
  - Revenue Cloud
release: "264"
---
# Agentforce for Self-Service Quoting Community

The Self-Service Quoting Community Agent handles the full B2B ordering lifecycle in one conversation. Verified buyers on your customer portal can find products, build quotes based on your pricing rules, and place orders without waiting for a sales rep. If a buyer needs help the agent can't give, it transfers the conversation to a live support queue and passes along the quote. The rep can then pick up right where the buyer left off.

When B2B buyers need to browse your catalog, check real-time list pricing, and place orders, the Self-Service Quoting Community Agent handles the whole flow in one chat. Buyers can search products, view details, create a quote, add line items, and convert the quote to an order. They do it all from the embedded messaging window, whether it's on your authenticated customer portal or on a public site by using one-time password authentication.

The agent runs as an Agentforce Service Agent on the Enhanced Chat v2 messaging channel. It uses the standard price book, product catalog, and account records in your org. Buyers authenticate through the portal session or a one-time email verification code. When a buyer confirms an order, the agent syncs the outcome to the underlying quote and order records. If a buyer asks for something outside the agent's scope, such as a discount, an order modification, or a cancellation, the agent politely declines and transfers the conversation to a live support representative along with any in-progress quote.

The Self-Service Quoting Community Agent is designed for users who participate in the self-service ordering lifecycle, such as:

- Verified B2B buyers who reorder standard products, check pricing, request quotes for further negotiation, and place orders on their own schedule.
- Live support representatives who receive escalated conversation context along with any in-progress quote so they can continue the buyer's journey.

Use the Self-Service Quoting Community Agent to:

- Give buyers 24/7 access to product search, list pricing, and order placement.
- Reduce context switching by keeping browse, quote, and order actions in one conversation.
- Let sales reps focus on complex, high-value deals by handling routine list-price transactions automatically.
- Keep buyers moving with a clean handoff to the Escalation subagent when a request falls outside scope.

- **[Set Up the Self-Service Quoting Community Agent](https://help.salesforce.com/s/articleView?id=ind.rev_agent_set_up_self_service.htm&release=264.0.0&type=5)**  
    Create the Self-Service Quoting Community Agent from a template, and connect it to a messaging channel and fallback queue. Then set up the community users and public site buyers use to reach it.
- **[Subagent: Self-Service Ordering](https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_self_service_ordering.htm&release=264.0.0&type=5)**  
    Help verified users browse products, build quotes at list price, and place orders.