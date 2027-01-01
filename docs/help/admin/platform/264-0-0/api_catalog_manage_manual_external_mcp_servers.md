---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0df855efb03d1171c49d538c0bdafbe216cf1da62aec302a55dea60c7f55e26
title: Register External MCP Servers in API Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_manage_manual_external_mcp_servers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_manage_manual_external_mcp_servers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92273814756974cb18bda8ef0632789b5dee4659f1d2f21c4190c6d599266e3a
description: Register external MCP servers manually in API Catalog to make their tools available for use in Agentforce agents. Create connections to authorize the servers in Salesforce and specify the tools they can access. You can also view MCP servers installed from AgentExchange. Then, add tools the servers can use.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Register External MCP Servers in API Catalog

Register external MCP servers manually in API Catalog to make their tools available for use in Agentforce agents. Create connections to authorize the servers in Salesforce and specify the tools they can access. You can also view MCP servers installed from AgentExchange. Then, add tools the servers can use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62994e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62994e66 ">To access API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62994e66 ">
              <p>Available to Salesforce admins by default.</p>
              <p style="margin-bottom:0;">For other users, View Setup</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62994e66 ">To register an MCP server:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62994e66 ">Customize Application AND Manage AI Agents</td>
          </tr>
        </tbody>
      </table>

![A flowchart that shows steps for registering and managing an external MCP server in API Catalog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/api_catalog_mcp_servers_external.png)

When you register or edit an external MCP server or add its tools, Salesforce scans the server or tools and assigns a risk score. The score lets you know the level of assessed risk that the server or tool might contain tool poisoning attacks. Examples of tool poisoning attacks include malicious instructions in tool descriptions that can manipulate Agentforce into exfiltrating data, escalating privileges, or ignoring safety guardrails. Review the risk score at each stage and confirm that you understand the risk before proceeding. See [MCP Risk Score](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_risk_score.htm&type=5&language=en_US).

To register and create a connection for an external MCP server, use these steps.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Select the **External Servers** tab.
3. Click **Add MCP Server** and select **Register External MCP Server**.
4. Enter a unique name and description for the server.
5. Enter the server URL. This URL is the HTTPS endpoint for your external MCP server.
6. Select an authentication method.
    
    - For **No Authentication**, skip to the next step.
    - For **OAuth 2.0**, fill in these fields:
        - **Identity Provider URL**: The authorization server endpoint for authentication requests. Pre-filled and read-only for servers registered from AppExchange.
        - **Scope** (optional): Comma-separated list of permissions the server requires to access tools and APIs. Pre-filled and read-only for servers registered from AppExchange.
        - **Client ID**: The unique ID of the MCP server, used to request access via the authorization server.
        - **Client Secret**: The MCP server and the authorization servers share the password. Keep this value secure.
    - For **Use External Credential**, see the steps for selecting an external credential that provides per-user authentication in [Register a Third-Party MCP Server in Agentforce Registry](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_connect_register.htm&type=5&language=en_US).
7. Click **Create and Continue**.
    
    Salesforce creates a connection with the server and sends a ping to validate it. If **No Authentication** or **Auth 2.0** is your authentication method, Salesforce also creates a named credential, external credential, and permission set to authenticate with your server. Salesforce automatically assigns the **ServerName** permission set to you so you can manage the server. Your agent doesn't require this permission set on users or the agent's user record to use your server tools. See [Named Credentials Schema](https://help.salesforce.com/s/articleView?id=xcloud.nc_parts_of_nc.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note If you delete the permission set or remove it from your user record, you can't manage your server.
8. Review the **Risk Assessment** panel for the server.
    
    - Low: No action is required. Salesforce found no risks during registration.
    - Medium or High: Review the flagged tool descriptions. Check the box to accept the risk and click **Save**. See [MCP Risk Score](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_risk_score.htm&type=5&language=en_US).

## Manage External MCP Server Tools in API Catalog

Add and remove tools that a manually registered external MCP server can use.

Allow only tools that you trust. Before allowlisting, carefully review tool names and descriptions to make sure that you understand their function and scope. If you see a warning that one or more tool descriptions contain bidirectional or decorative Unicode characters, invisible characters, or multiple languages or scripts, consider these tools to be high risk. If you have any concerns, before allowlisting, copy and paste the tool descriptions into a text editor and manually review them.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Select the **External Servers** tab.
3. Select a manual external MCP server.
4. Select the **Tools** tab and click **Manage Tools**.
5. To add or remove a tool, switch between **Add Tool** and **Added**.
6. Review the **Risk Assessment** panel for each tool.
    
    - Low: No action is required. Salesforce found no risks during registration.
    - Medium or High: Review the flagged tool descriptions. Check the box to accept the risk and click **Save**. See [MCP Risk Score](https://help.salesforce.com/s/articleView?id=ai.agent_mcp_registration_manage_risk_score.htm&type=5&language=en_US).
7. Click **Allow and Continue**.
    
    If External Credential is your authentication method (only for Agentforce Employee agents), assign the applicable permission set to users who want to interact with this server's tools. To assign users now, select **Manage User Assignments** and assign this permission set to one or more users. For instructions, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US&type=5).

#### See Also

- [Extend Your Agentforce Implementation](https://help.salesforce.com/s/articleView?id=ai.agent_mcp.htm&language=en_US)