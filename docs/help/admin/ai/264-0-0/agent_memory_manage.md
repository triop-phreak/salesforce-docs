---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a0e70f9ced9540162c9671a5a9aee6f5abd1cfc40445070d0fec0739bbd3570
title: Manage Your Agent's Memories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_memory_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1c908344c09bccb72c1c1c816ba766be6b6a5107cdd5f117a1a4064ef7b6f72
description: Manage how your Agentforce agents remember information about you across conversations.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manage Your Agent's Memories

Manage how your Agentforce agents remember information about you across conversations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

If you use Salesforce in Lightning Experience, you can manage your memories directly through the Memory & Preferences panel. If you chat with an agent elsewhere, for example on a website, portal, or messaging channel, you manage your memories by talking to the agent instead. See [Manage Your Agent's Memories Conversationally](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_conversationally.htm&release=264.0.0&type=5 "Manage your memory preference and stored memories by talking to your agent, if you're chatting with it outside the Agentforce panel in Lightning Experience.").

## How Agent Memory Works

As you interact with an agent, it can identify relevant information from your conversation and save it as a memory. The next time you interact with the same agent, it can use those memories as context to provide responses that are more relevant to you.

For example, if an agent remembers a preference or information you provided in an earlier conversation, it can use that information in a future conversation instead of requiring you to provide it again. Each agent can store up to 50 memories for you. You can also store up to 50 user-level memories that all of your agents can use. When a limit is reached, the oldest memories are automatically replaced by new ones. Review your stored memories periodically and remove information that you no longer want the agent to use.

## Control What Agents Remember About You

You can control whether an agent creates memories from your conversations and manage information that it has already remembered.

For Agentforce Employee agents in Lightning Experience, you can use the Memory & Preferences panel to manage your memory preference and stored memories. See [Manage Agent Access to Your Memories](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_access.htm&release=264.0.0&type=5 "Choose which agents can create memories from your conversations. Turning off access for an agent stops it from creating new memories, without deleting the ones it already created.").

## Manage Your Stored Memories

You can review the information that agents have remembered about you and manage it when your preferences or circumstances change.

In the Memory & Preferences panel in Lightning Experience, you can:

- Choose which agents can create memories from your conversations.
- View and search your stored memories.
- Edit memories that are inaccurate or outdated.
- Add memories that you want an agent, or all of your agents, to know.
- Import memories from a third-party AI tool or a file, for an agent or all of your agents.
- Export your memories.
- Delete memories that you no longer want an agent to use.

- **[Manage Your Agent's Memories in Salesforce](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_salesforce.htm&release=264.0.0&type=5)**  
    Control what your Agentforce Employee agents remember about you in the Memory & Preferences panel in Lightning Experience. Review, edit, and delete your memories, and choose which agents can create them.
- **[Manage Your Agent's Memories Conversationally](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_conversationally.htm&release=264.0.0&type=5)**  
    Manage your memory preference and stored memories by talking to your agent, if you're chatting with it outside the Agentforce panel in Lightning Experience.
- **[Control What Your Agent Saves to Memory](https://help.salesforce.com/s/articleView?id=ai.agent_memory_customize_extraction.htm&release=264.0.0&type=5)**  
    Custom extraction lets you define specific rules for what type of information your agent should and shouldn't save to agent memory.
- **[Agent Memory Considerations](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_considerations.htm&release=264.0.0&type=5)**  
    Learn about the requirements, limits, and management options that affect how Agent Memory personalizes your agent conversations.