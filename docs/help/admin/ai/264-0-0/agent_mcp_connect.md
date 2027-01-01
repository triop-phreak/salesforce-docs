---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf9cb17bbaf97ea05adef80a2923965cdbe1606ea8fcd0b7ebfff0a7e092437
title: Connect Agentforce Solutions to MCP Servers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_mcp_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfe3f1bb7260fe3fb638a99d97be49d221ff21f429cc6dad1b6dee8dba715064
description: The process for connecting Agentforce solutions to an MCP server depends on the source of the server. Connect third-party MCP servers by using the Agentforce Registry. Connect Mulesoft and Salesforce-hosted servers by using API Catalog.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Connect Agentforce Solutions to MCP Servers

The process for connecting Agentforce solutions to an MCP server depends on the source of the server. Connect third-party MCP servers by using the Agentforce Registry. Connect Mulesoft and Salesforce-hosted servers by using API Catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149476e75">Source</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149476e78">Connection or Activation</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149476e81">Assets</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d149476e75 ">External / Third party MCP Server (such as an external data or financial service
            provider) </td>

          <td data-label="Connection or Activation" class="slds-cell-wrap" style="vertical-align:top;" headers="d149476e78 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register.htm&amp;release=264.0.0&amp;type=5" title="Create a connection to a third-party Model Context Protocol (MCP) server. Allowlist the server tools that you want to use with your agents.">Register in Agentforce
              Registry.</a> Register an external MCP server from scratch or browse and install
            available, partner-built servers in AgentExchange.</td>

          <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d149476e81 ">View and allowlist tools in Agentforce Registry.</td>

        </tr>
        <tr class="">
          <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d149476e75 ">MuleSoft MCP Server</td>

          <td data-label="Connection or Activation" class="slds-cell-wrap" style="vertical-align:top;" headers="d149476e78 "><a href="https://help.salesforce.com/s/articleView?id=platform.api_catalog_manage_mulesoft_mcp_servers.htm&amp;language=en_US" target="_blank">Manage MuleSoft MCP Servers in API Catalog</a>.</td>

          <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d149476e81 ">View and allowlist tools in Mulesoft API Catalog.</td>

        </tr>
        <tr class="">
          <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d149476e75 ">
            <p>Salesforce Hosted MCP Server: Standard or Custom</p>
            <p style="margin-bottom:0;">See <a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/overview" target="_blank">Salesforce Hosted MCP Servers</a>.</p>
          </td>

          <td data-label="Connection or Activation" class="slds-cell-wrap" style="vertical-align:top;" headers="d149476e78 "><a href="https://help.salesforce.com/s/articleView?id=platform.api_catalog_manage_salesforce_hosted_mcp_servers.htm&amp;type=5&amp;language=en_US" target="_blank">Create and activate in API Catalog</a>, then <a href="https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register.htm&amp;release=264.0.0&amp;type=5" title="Create a connection to a third-party Model Context Protocol (MCP) server. Allowlist the server tools that you want to use with your agents.">register in Agentforce
              Registry</a>.</td>

          <td data-label="Assets" class="slds-cell-wrap" style="vertical-align:top;" headers="d149476e81 ">
            <ul>
              <li>Standard: Determined by Salesforce. See <a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.html" target="_blank">Standard MCP Servers Reference</a>.</li>

              <li>Custom: Select and add tools from APIs. See <a href="https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/custom-servers.html" target="_blank">Custom MCP Servers</a>.</li>

            </ul>
            <p style="margin-bottom:0;">Add prompts by using Prompt Builder. NOTE Agentforce agents currently support MCP
              tools only.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

- Create and activate Salesforce-hosted MCP servers in API Catalog, then add them in Agentforce Registry so that agents can access the tools you allowlist.
- Other MCP servers and APIs connected to Salesforce in API Catalog can be viewed in API Catalog or the Agentforce Registry. However, they can be managed only in API Catalog.
- MCP Servers connected to Salesforce through the Agentforce Registry can be viewed in the Agentforce Registry or API Catalog. However, they can be managed only in the Agentforce Registry.

When you connect an MCP server to Salesforce through Agentforce Registry or API Catalog, you allowlist the individual server tools you want to use with Agentforce. Tools are added to the Agentforce asset library as agent actions, then they're available to add to an agent, just like any other agent action.

- **[Register a Third-Party MCP Server in Agentforce Registry](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register.htm&release=264.0.0&type=5)**  
    Create a connection to a third-party Model Context Protocol (MCP) server. Allowlist the server tools that you want to use with your agents.
- **[Register a Salesforce-Hosted MCP Server in Agentforce Registry](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register_hosted.htm&release=264.0.0&type=5)**  
    Add a Salesforce-hosted MCP server in API Catalog, then register it in Agentforce Registry so that your agents can access its tools.
- **[Manage MCP Server Registrations in Agentforce Registry](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage.htm&release=264.0.0&type=5)**  
    Edit your MCP server’s details, tools, and policies, or delete your MCP server registration entirely.

#### See Also

- [_Salesforce Headless Toolkit_: MCP Solutions for Headless Development](https://developer.salesforce.com/docs/platform/headless-get-started/guide/headless-mcp.html)