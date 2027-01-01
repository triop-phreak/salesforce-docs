---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f9f5f425087f89b1d59bf82f2069c99d608f80f745fa773626dd97b33251e96
title: View Stored Memories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_memory_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_memory_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2ca5dd868248e5140da74929cc4c94e04908be9b7fbcce813947a1c1862f71f
description: Review all memories stored from your agent conversations to understand what information agents use to personalize your interactions. Each memory shows the content, date last updated, and the agent that created it.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# View Stored Memories

Review all memories stored from your agent conversations to understand what information agents use to personalize your interactions. Each memory shows the content, date last updated, and the agent that created it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

The Memory & Preferences panel is available only for Agentforce Employee agents in the Agentforce panel in Lightning Experience. If you chat with an agent anywhere else, see [Manage Your Agent's Memories Conversationally](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_conversationally.htm&release=264.0.0&type=5 "Manage your memory preference and stored memories by talking to your agent, if you're chatting with it outside the Agentforce panel in Lightning Experience.").

1. Click the Agentforce icon to open the Agentforce panel.
    
    If you don't see it, ask your Salesforce admin to enable Agentforce.
2. From the Agentforce panel, click **Memory & Preferences**.
3. Review the list of memories in **Stored Memories**.
    
    View all stored memories in a sortable table. If no memories exist yet, start a conversation with the agent, or type a phrase like remember this: I like hydration reminders every two hours during work hours. to create a memory.
    
    ![Memory and Preferences panel with the Stored Memories list highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_memory_view_list_of_memories.png)