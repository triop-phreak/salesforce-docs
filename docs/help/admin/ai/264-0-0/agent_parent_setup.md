---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2220d6e69764b5ea5ed6b886d7760b793156f1f0b24379c2a3e1f4a29777f9c
title: Set Up Your Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_parent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_parent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6f7e77bf868f6e8471690964013313145605d416658a5aca3b4583daba41c8c
description: Before you launch agents, it’s important to understand what needs to happen first. Understand key prerequisites, turn on Einstein and Agentforce, and prepare your data.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Set Up Your Agent

Before you launch agents, it’s important to understand what needs to happen first. Understand key prerequisites, turn on Einstein and Agentforce, and prepare your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Beginning in November 2026, the Agentforce platform is automatically enabled by default for all orgs with Agentforce access, as granted by SKUs, licensing, and editions. The Agentforce setting has been removed from the Agentforce Agents page in Setup, so you can build, test, and deploy agents with one less step.

This change doesn't apply to Government Cloud. See [Enable the Agentforce Platform for Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_agentforce_enable.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Beginning in April 2026, agent topics are now called subagents. There are no changes to functionality. During this transition, you may see a mix of the new and previous terms in our documentation.

- **[Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&release=264.0.0&type=5)**  
    Set up Einstein generative AI to get access to powerful generative AI features.
- **[Select Agentforce Model Option](https://help.salesforce.com/s/articleView?id=ai.agent_setup_select_model_provider.htm&release=264.0.0&type=5)**  
    We recommend using the Salesforce Default model option for Agentforce, which enables Salesforce to select the best model mix for agent accuracy and performance. But you can choose an AWS-Hosted or Google Gemini model option instead.
- **[Access Agentforce Studio and the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_studio.htm&release=264.0.0&type=5)**  
    The Agentforce Studio app is the home of the new Agentforce Builder and a central hub for building, testing, and monitoring your agents. By default, Agentforce Studio is available in the App Launcher to all users in orgs with access to Agentforce. Each feature within Agentforce Studio requires its own permissions.
- **[Create an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&release=264.0.0&type=5)**  
    Create intelligent, trusted, and customizable agents for your customers and employees.
- **[Define Agent-Level Instructions and System Messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&release=264.0.0&type=5)**  
    Agent-level instructions provide your agent with guidance on how to interact in all situations, including any rules it should follow. Your agent sends system messages, such as welcome and error messages, when your users begins chatting with an agent and if they encounter system errors.
- **[Update Language Settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&release=264.0.0&type=5)**  
    Change the language and tone of your agent’s messages to better suit your company’s brand.
- **[Versioning and Editing Agents](https://help.salesforce.com/s/articleView?id=ai.agent_versions_lifecycle.htm&release=264.0.0&type=5)**  
    Learn about the different states of agents as you create and iterate on your agents, including editable states and how to version your agent.
- **[Manage Agent Versions in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.agent_versions.htm&release=264.0.0&type=5)**  
    Create multiple versions of an agent to make and test changes without taking the active version out of production. Or create a version to save as a backup, so you can quickly revert to a previous version. When you create a new version of an agent, Salesforce creates independent copies  of the agent's subagents, actions, and other assets. Every agent and agent version has its own assets, and assets aren't shared.
- **[Ground Agentforce in Data](https://help.salesforce.com/s/articleView?id=ai.agent_parent_data.htm&release=264.0.0&type=5)**  
    A great agent uses your data to provide high-quality responses. Learn about methods for connecting agents to knowledge sources, including internal data, unstructured documents, and web search.
- **[Agent Memory](https://help.salesforce.com/s/articleView?id=ai.agent_memory.htm&release=264.0.0&type=5)**  
    Agent Memory helps your agents personalize responses by remembering relevant details from your users' conversations. Use it to reduce how often your users repeat themselves and to help agents give more relevant answers over time.
- **[Reset Your Agents' Connection to Backend Services](https://help.salesforce.com/s/articleView?id=ai.agent_setup_reconnect_services.htm&release=264.0.0&type=5)**  
    Use the Reconnect Your Agent to Backend Services setting to reset and restore your org's connection to the backend services that Agentforce requires. Agentforce is enabled for all orgs by default, but if provisioning fails for your org, Salesforce prompts you to reconnect manually. You can also reconnect to resolve unexpected agent behavior.