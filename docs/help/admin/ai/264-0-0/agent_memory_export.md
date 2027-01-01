---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ac3ac1d9ce33178d1a9fee1d3bff1db3f8227bad7cf5adc8a98dad236129ec8
title: Export Memories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_memory_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_memory_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02b06dff1ece6dfd63520303e4c661c7b44cca77e67bbd69dd08c08430e390a1
description: Export all stored memories for a specific agent to a markdown file. Use exported files to back up memories or transfer them to another system.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Export Memories

Export all stored memories for a specific agent to a markdown file. Use exported files to back up memories or transfer them to another system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

The Memory & Preferences panel is available only for Agentforce Employee agents in the Agentforce panel in Lightning Experience. If you chat with an agent anywhere else, see [Manage Your Agent's Memories Conversationally](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_conversationally.htm&release=264.0.0&type=5 "Manage your memory preference and stored memories by talking to your agent, if you're chatting with it outside the Agentforce panel in Lightning Experience.").

1. Click the Agentforce icon to open the Agentforce panel.
    
    If you don't see it, ask your Salesforce admin to enable Agentforce.
2. From the Agentforce panel, click **Memory & Preferences**.
3. In **Stored Memories**, click the settings icon, and select **Export Memories**.
    
    ![Stored Memories settings dropdown menu with Export Memories highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_memory_export.png)
4. In the export dialog, select the agent whose memories you want to export.
    
    The export option is available only when the agent has stored memories.
    
    ![Export Memories dialog showing the list of available agents.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_memory_export_agent.png)
5. Click **Export**.

A markdown file containing all memories for the selected agent downloads to your system. The file includes all memory content, formatted for easy viewing or reimporting. If an internal error occurs during export, you see "We can't retrieve memories." Try the export again.