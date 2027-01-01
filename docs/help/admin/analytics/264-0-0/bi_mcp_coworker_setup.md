---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e10236a0797612a55db4bfe820ce64ab72402711a991040d688087ffd1ed50d
title: Set Up Agentforce Coworker to Query CRM Analytics Data (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_mcp_coworker_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 715de4f2bb0b6febbe5ce57c0c48f3b111099e417948476787b9acb40c93b59b
description: Turn on CRM Analytics MCP server, and connect it to Agentforce Coworker through a dedicated agent so that your users can ask CRM Analytics questions.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Up Agentforce Coworker to Query CRM Analytics Data (Beta)

Turn on CRM Analytics MCP server, and connect it to Agentforce Coworker through a dedicated agent so that your users can ask CRM Analytics questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note CRM Analytics MCP server is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28363e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28363e78 ">To set up the connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28363e78 ">System Administrator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28363e78 ">To ask CRM Analytics questions in Coworker:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28363e78 ">Use CRM Analytics</td>

          </tr>
        </tbody>
      </table>

Before you start, make sure that:

- Agentforce is turned on in your org.
- Agentforce Coworker is turned on and provisioned. Coworker requires Data 360 to be activated and a Home CRM connector. For the permissions and licenses that Coworker needs, see [Turn On Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html).
- Your org has CRM Analytics and access to the CRM Analytics MCP server beta release.

To set up, connect Agentforce Coworker to a dedicated CRM Analytics agent that uses CRM Analytics MCP server. For how the parts work together, see [CRM Analytics with Agentforce Coworker (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_overview.htm&release=264.0.0&type=5 "Connect Agentforce Coworker to a dedicated CRM Analytics agent that uses CRM Analytics MCP server so that your users can ask natural-language questions about their analytics data without leaving Coworker.").

1. Turn on CRM Analytics MCP server.
    
    1. From Setup, in the Quick Find box, enter MCP Servers, and then select **MCP Servers** under API Catalog.
        
        ![The MCP Servers page with the Flex Credits billing banner.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mcp_coworker_server_banner.png)
    2. On the Salesforce Services tab, find crma-beta and set Server Status to Active.
    
    Confirm that crma-beta shows an Active status and 10 tools. The page shows a banner that says Salesforce MCP server usage can be billed (Flex Credits). This banner is expected.
    
    ![The crma-beta server with Active status and 10 tools.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mcp_coworker_server_active.png)
2. To make the server's tools available to agents, register the server in the Agentforce Registry.
    
    1. From Setup, in the Quick Find box, enter MCP, and then select **Registered MCP Servers** under Agentforce Registry.
    2. Click **New**, and add the crma-beta server.
    
    Confirm that the registry lists `analytics.crma-beta` with the type Standard and the connection status Active.
    
    ![The analytics.crma-beta server in the registry with Active connection status.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mcp_coworker_registry.png)
3. Create an Agentforce Employee Agent named `crma_mcp`.
    
    For the subagents, actions, and rules that the agent definition sets up, see [CRM Analytics with Agentforce Coworker (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_overview.htm&release=264.0.0&type=5).
    
    1. From Agentforce Studio, open Agents and click **New Agent**.
        
        ![The Agents list in Agentforce Studio with New Agent highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mcp_coworker_new_agent.png)
    2. Create the agent from the Employee Agent template.
    3. To switch to script view in Agentforce Builder, click the code icon in the upper right.
        
        ![The code icon in Agentforce Builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_mcp_coworker_script_view.png)
    4. Replace the contents of the script with the definition in [CRM Analytics Agent Definition for Agentforce Coworker](https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_agent.htm&release=264.0.0&type=5 "Use this agent definition to create the crma_mcp Agentforce Employee Agent that connects Agentforce Coworker to CRM Analytics MCP server.").
    5. Save your work.
4. Turn on the agent for Coworker.
    
    1. Open the `crma_mcp` agent, and then open Agent Settings.
    2. To make the agent available to Coworker's Search Agent, turn on the agent for all relevant channels and connections.
    3. Activate the agent, and then click **Commit Version**.
    
    A draft version isn't live. Confirm that the agent is active and appears in the list of agents in Agentforce Studio.
5. Open Agentforce Coworker and ask a CRM Analytics question.
    
    Coworker routes your question to the `crma_mcp` agent, which calls the `crma-beta` MCP tools and returns results based on your data. Replace the names in these examples with assets in your org.
    
    - "List my CRM Analytics dashboards and summarize the _Sales Analytics Home_ dashboard."
    - "What datasets are in the _Demo Assets_ app?"
    - "Run a SAQL query on the _Opportunity_ dataset to get the total Amount by StageName."
    
    If the setup works, Coworker returns the dashboards, datasets, and query results that you have access to in CRM Analytics.

For access, security, and billing considerations and fixes for common problems, see [Considerations and Troubleshooting for CRM Analytics in Coworker](https://help.salesforce.com/s/articleView?id=analytics.bi_mcp_coworker_considerations.htm&release=264.0.0&type=5 "Review the access, security, and billing considerations for asking CRM Analytics questions in Agentforce Coworker, and find fixes for common problems.").