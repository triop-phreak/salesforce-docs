---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8031e62d39e162ac7018dd4f35447c05c1d5e7e432ec10bb80e1248d75fb9bbf
title: Use Grid Agent to Create or Analyze a Column
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_grid_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_grid_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffc48bb6d12fb4adb9ebe45671698f9783756bddeb9a1c0cb8f5c16157b4274c
description: Grid Agent is an AI agent in the Agentforce Grid sidebar that creates and analyzes columns from plain-language requests. Describe what you want, review the proposed changes, and approve them. Grid Agent handles the configuration.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Use Grid Agent to Create or Analyze a Column

Grid Agent is an AI agent in the Agentforce Grid sidebar that creates and analyzes columns from plain-language requests. Describe what you want, review the proposed changes, and approve them. Grid Agent handles the configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195832e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195832e80 ">To create and modify worksheets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195832e80 ">Manage Agentforce Grids</td>

          </tr>
        </tbody>
      </table>

1. In the Grid Agent sidebar, enter your request, and then click **Send**.
    
    For example, enter "Create a column that summarizes each case description."
2. Review the proposed changes.
    
    Grid Agent describes what it plans to create, including the column name, source field, and logic.
3. To create the column, click **Confirm**. To leave your grid unchanged, click **Cancel**.
    
    Grid Agent shows a summary of the column, including any rows that didn't process.
4. To analyze column data, enter a question in the Grid Agent sidebar.
    
    For example, enter "What patterns do you see in the Sales Stage column?"
5. Click **Send**.
6. Review Grid Agent's response.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip To build multiple columns, describe the full workflow in your request. For example, enter "Create a worksheet that summarizes case descriptions, identifies sentiment, and flags high-priority cases."