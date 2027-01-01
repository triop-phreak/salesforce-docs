---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96904811383d0632e600776d6ecfdc31ab3ccc51752f282e2f28f61a002cbbfe
title: Activate Standard Salesforce MCP Servers in API Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_activate_salesforce_mcp_servers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_activate_salesforce_mcp_servers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc3fbd6020b1205651d464c052a5012bd73fed9db7598ffcf717e8a3e24f2dce
description: Standard Salesforce MCP servers automatically appear in your catalog. Activate them to use with Agentforce and other supported MCP clients.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Activate Standard Salesforce MCP Servers in API Catalog

Standard Salesforce MCP servers automatically appear in your catalog. Activate them to use with Agentforce and other supported MCP clients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79476e31">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79476e31 ">To access API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79476e31 ">
              <p>Available to Salesforce admins by default.</p>
              <p style="margin-bottom:0;">For other users, View Setup</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79476e31 ">To activate standard Salesforce MCP servers:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79476e31 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

![A flowchart that shows steps for activating Salesforce standard MCP servers in API Catalog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/api_catalog_mcp_servers_salesforce_standard.png)

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Select an MCP server.
3. To activate an MCP server, click **Activate**.
    
    After you activate a server, you can optionally add it to Agentforce Registry.
4. To deactivate an MCP server, select an active server that isn’t in use, and then click **Deactivate**.
    
    Tools from this MCP server stop running until you reactivate it.

#### See Also

- [_Salesforce Hosted MCP Servers Guide_: MCP Servers and Tools Reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/servers-reference.html)