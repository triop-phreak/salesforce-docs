---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9779517eabe9be55c1a252fb67133426f9857a413b6ec55e0b6153502ac9035c
title: Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a60591bd1fc12fbea467eb9f9f080197f6ece20485918975f92c349689a3309a
description: Actions are how agents get things done. Agents include a library of actions, which are the tools an agent can use to do its job. For example, if a user asks an agent for help with writing an email, the agent first selects a subagent, then it launches an action that drafts and revises the email and grounds it in relevant Salesforce data.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agent Actions

Actions are how agents get things done. Agents include a library of actions, which are the tools an agent can use to do its job. For example, if a user asks an agent for help with writing an email, the agent first selects a subagent, then it launches an action that drafts and revises the email and grounds it in relevant Salesforce data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

- **[Common User Access for Standard Agent Actions](https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&release=264.0.0&type=5)**  
    Learn about the permissions required for users to run many standard agent actions.
- **[Add an Action to a Subagent from the Asset Library](https://help.salesforce.com/s/articleView?id=ai.agent_actions_add_asset_library.htm&release=264.0.0&type=5)**  
    Add standard actions to your agent to start handling common business use cases quickly, or create custom actions tailored to your business needs. When you add these actions to an agent, the agent gets its own, independent copy. Changes to template actions within the asset library aren't automatically synced to subagents and actions within your agent. Changes made to one agent's actions don't affect another agent's subagents or actions.
- **[Verify Customers with Standard Subagents in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.service_agent_customer_verification.htm&release=264.0.0&type=5)**  
    To verify the identity of an unverified user in an agent session, configure your agent to use the Customer Verification subagent or the Service Customer Verification subagent and limit access to subagents and actions that you specify. You can require different levels of verification for different subagents and actions, based on your business’s security requirements.
- **[Edit the Loading Text for an Agent Action](https://help.salesforce.com/s/articleView?id=ai.agent_actions_loading_text.htm&release=264.0.0&type=5)**  
    Loading text tells the user what an agent is doing while an action runs in the background. For editable actions, both standard and custom, you can specify the loading text and tailor it for each action individually.
- **[Enhance Agent Action UI with Custom Lightning Types](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_enhance.htm&release=264.0.0&type=5)**  
    Customize the user interface (UI) for an agent action’s input and output by using custom Lightning types.
- **[Agent Actions in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_legacy.htm&release=264.0.0&type=5)**  
    Create and manage actions in the legacy Agentforce Builder.
- **[Editing Standard Agent Action Reference Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_edit_reference.htm&release=264.0.0&type=5)**  
    Customize the behavior of some standard agent actions by editing the underlying flow or prompt template.
- **[Explore Standard Agent Actions](https://help.salesforce.com/s/articleView?id=ai.agent_actions_ref_pointer.htm&release=264.0.0&type=5)**  
    Learn all about the agent actions Salesforce provides out of the box in our comprehensive reference library.

#### See Also

- [The Building Blocks of Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_building_blocks.htm&release=264.0.0&type=5 "Get to know the key components of agents, including subagents and actions, data, connections and channels, and the reasoning engine.")
- [Trust and Agentforce](https://help.salesforce.com/s/articleView?id=ai.copilot_trust.htm&release=264.0.0&type=5 "With Salesforce, it’s easy to build safe AI agents because agents are designed to help mitigate the risks associated with generative AI technology.")
- [Standard Agent Action Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&release=264.0.0&type=5 "Standard actions are included by default with your agents. Many standard agent actions are available to all users who have permission to access Agentforce. Other standard actions are built to work with specific clouds or products, so they require an additional license or permission. When you add a standard action to your agent, customize the action for your use case, including the underlying flow, prompt template, or other reference action.")