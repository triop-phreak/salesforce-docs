---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a58a3bcc38085e5ca9e40a7c62373c70451d106e275740c7b747f72e3479fd77
title: Search and Filter Memories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_memory_search_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_memory_search_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a46458f55a056c1110c51d282ca3ccbd5faecc827d40755cb6d96768020a0f7a
description: Quickly find specific memories by searching memory content with keywords, sorting by date or agent, and filtering results by agent. Use these options when you have multiple memories stored.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Search and Filter Memories

Quickly find specific memories by searching memory content with keywords, sorting by date or agent, and filtering results by agent. Use these options when you have multiple memories stored.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

The Memory & Preferences panel is available only for Agentforce Employee agents in the Agentforce panel in Lightning Experience. If you chat with an agent anywhere else, see [Manage Your Agent's Memories Conversationally](https://help.salesforce.com/s/articleView?id=ai.agent_memory_manage_conversationally.htm&release=264.0.0&type=5 "Manage your memory preference and stored memories by talking to your agent, if you're chatting with it outside the Agentforce panel in Lightning Experience.").

1. Click the Agentforce icon to open the Agentforce panel.
    
    If you don't see it, ask your Salesforce admin to enable Agentforce.
2. From the Agentforce panel, click **Memory & Preferences**.
3. In **Stored Memories**, enter keywords in the **Search Memories** field to search within memory content.
    
    ![Stored Memories list filtered by a search keyword.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_memory_search.png)
4. To filter by agent, click the filter icon next to the search field, and then select an agent from the **Filter by Agent** list.
    
    ![Filter by Agent dropdown list open above the Stored Memories list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/agent_memory_filter.png)

The memory list updates to show only memories that match your search and filter criteria.