---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aeed40fd76b2d25831035f9becdb8fadfe815e8114b828a902d130add134ba19
title: Salesforce Considerations for Agentforce Projects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_plan_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_plan_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c521a13a1fb359bdf6e32028b0cbdbff8d6b89213440de1562fa09185322ca7b
description: Your AI agent must coexist with your current Salesforce configuration and architecture. Consider Salesforce-specific factors that can influence your Agentforce implementation.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Salesforce Considerations for Agentforce Projects

Your AI agent must coexist with your current Salesforce configuration and architecture. Consider Salesforce-specific factors that can influence your Agentforce implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

## Licensing and Provisioning

Each Agentforce project is unique, so the Salesforce products and features you need for your project vary depending on your use case. Check with your Salesforce account executive to confirm the licensing requirements for the specific AI agent you want to build.

## Billing and Consumption

Agentforce uses a consumption-based pricing model. For more information on how usage is billed, see [Agentforce Pricing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US). You can also refer to your contract or contact your account executive.

## Requirements

To use Agentforce, these products and features must be enabled in your Salesforce org:

- Lightning Experience
- Einstein Generative AI
- Data 360

## Einstein Bots

Have you implemented Einstein Bots in your Salesforce org? If so:

- How are the bots being used today?
- How is performance measured?
- Are there specific business outcomes you’re trying to improve with generative AI?
- Are you considering [turning your bot into an AI agent](https://help.salesforce.com/s/articleView?id=service.bots_service_create_agent_from_bot.htm&language=en_US)?

## Existing Automation

With Agentforce, your AI agents use [agent actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&language=en_US) as tools to accomplish specific tasks. Those agent actions are built on top of existing Salesforce Platform technology, such as flows, Apex, and prompt templates. Start cataloging any existing automations related to your use case that you might be able to repurpose for your AI agent.

#### See Also

- [_Trailhead_: Agentforce: Agent Planning](https://trailhead.salesforce.com/content/learn/modules/agentforce-agent-planning)