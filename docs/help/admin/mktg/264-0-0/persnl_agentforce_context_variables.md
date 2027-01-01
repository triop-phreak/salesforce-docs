---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7de4643f71a57b8894eac8aa95a5da549e6410f6e6369dd1257c450404d22fdc
title: Configure Context Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_context_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_context_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 727ff83d143066fdf83dcb9b534b0ac8cc9b6139d40c2fa4314cc9fa6f91b078
description: Context variables pass data, such as a customer's identity or browsing history, from your website to the agent. For example, the AWAC can pass a context variable IndividualId to the agent. This immediate context allows the agent to personalize interactions–like suggesting outdoor gear based on the Northern Trail Outfitters–without asking redundant questions.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Context Variables

Context variables pass data, such as a customer's identity or browsing history, from your website to the agent. For example, the AWAC can pass a context variable IndividualId to the agent. This immediate context allows the agent to personalize interactions–like suggesting outdoor gear based on the Northern Trail Outfitters–without asking redundant questions.

Consider a scenario where a user accesses the Northern Trail Outfitters website, browses for “winter hiking boots,” and opens the chat widget to ask about sizing.

- Without a context variable such as `IndividualId`, the agent sees only an unauthenticated guest user on the Boots page. The agent must ask questions such as, "What is your name?" or "Have you shopped with us before?" to understand the user’s history. Consequently, the user feels treated like a stranger despite being a loyal customer.
- With the `IndividualId` context variable configured, the website automatically passes the variable to the agent. The agent uses the `IndividualId` to instantly query Data 360. This query returns the user profile, revealing purchase history and preferences. The agent can skip the basic questions and immediately ask: "Hi! Are you looking for boots to match the hiking socks you bought last month? We have the XTrekker boots available in your usual size 8."

To use context variables, see . [Use Context Variables in Messaging Conversations](https://help.salesforce.com/s/articleView?id=ai.service_agent_context_variables.htm&language=en_US).

#### See Also

- [_Salesforce Help:_ Configure the Context Passing Framework for Agentforce](https://help.salesforce.com/s/articleView?id=experience.support_context_passing_framework_config.htm&language=en_US)
- [_Salesforce Developers Blog:_ Control Agent Access and Decision-Making with Variables and Filters](https://developer.salesforce.com/blogs/2025/04/control-agent-access-and-decision-making-with-variables-and-filters)