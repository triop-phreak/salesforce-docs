---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66c17e522f53f8f4ac11ab1d0d21722e238c7ff91889ee6391f2f4f38016b7c5
title: Remove MCP Servers from API Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_remove_mcp_servers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_remove_mcp_servers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b6406ca01449659eaff0d87fabc53dbb0c69af2634464127859cb70d107375b
description: You can remove custom Salesforce, MuleSoft, and manually registered external MCP servers from API Catalog.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Remove MCP Servers from API Catalog

You can remove custom Salesforce, MuleSoft, and manually registered external MCP servers from API Catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47107e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47107e66 ">To access API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47107e66 ">
              <p>Available to Salesforce admins by default.</p>
              <p style="margin-bottom:0;">For other users, View Setup</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47107e66 ">To remove MCP servers from API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47107e66 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. To make sure that an MCP server is eligible to remove, follow these steps.
    1. Remove the MCP server tools from any agents or other automations that are using them. For external MCP servers, see [View Agents That Use an External MCP Server](https://help.salesforce.com/s/articleView?id=platform.api_catalog_view_agents_that_use_mcp_server.htm&release=264.0.0&type=5 "See which Agentforce agents use tools from an external MCP server. Open an agent from the Usage tab to review it in Agentforce Studio.").
    2. For a Salesforce custom MCP server, deactivate the server in API Catalog.
    3. For a MuleSoft MCP server, remove the server’s consumer endpoint in Anypoint API Manager. Removing the endpoint prevents API Catalog from syncing the MCP server into API Catalog again.
2. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
3. Select either the **Salesforce Servers** or **External Servers** tab, depending on the type of server to remove.
4. In the MCP server list, for the MCP server to remove, select **Remove**.

#### See Also

- [_MuleSoft Documentation_: Manage API Instances](https://docs.mulesoft.com/api-manager/latest/api-instance-landing-page)