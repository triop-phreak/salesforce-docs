---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a51919971cb616bb502f7ffb72e97807cc5445f5e213a7fa95470a8baa1e375f
title: Create Custom Salesforce MCP Servers in API Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_create_custom_salesforce_mcp_servers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_create_custom_salesforce_mcp_servers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 245a7227ee4e9e7a0e764a081a4542af307cdc234e13a6871f2d621983c6ef55
description: If you have the Salesforce Hosted MCP servers feature enabled, you can create custom Salesforce MCP servers. Use API Catalog to create the server, add assets to it, and then activate it to use with Agentforce and other supported MCP clients.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Custom Salesforce MCP Servers in API Catalog

If you have the Salesforce Hosted MCP servers feature enabled, you can create custom Salesforce MCP servers. Use API Catalog to create the server, add assets to it, and then activate it to use with Agentforce and other supported MCP clients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55722e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55722e66 ">To access API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55722e66 ">
              <p>Available to Salesforce admins by default.</p>
              <p style="margin-bottom:0;">For other users, View Setup</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55722e66 ">To create or edit a custom MCP server:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55722e66 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

![A flowchart that shows steps for creating and managing Salesforce custom MCP servers in API Catalog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/api_catalog_mcp_servers_salesforce_custom.png)

To create a custom MCP server, use these steps.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Click **Create Salesforce MCP Server**.
3. Enter a unique label, name, and description.
4. Click **Create**.
    
    After you create the server, you can edit the label and description, but not the name.

## Add Salesforce MCP Server Tools That Map to APIs, Apex Actions, and Flows

In the MCP server details, add tools for the MCP server to use. You can map these tools to Apex REST, AuraEnabled, Connect REST, and Named Query APIs, as well as to Apex actions and flows.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Select the **Salesforce** tab.
3. Select the custom MCP server to add tools to.
4. Make sure to deactivate the MCP server if it's active.
5. Click **Add Server Assets**, and then select **Add Tools**.
6. Select the list view for the items you want to add tools from.
7. Select an item.
8. To add or remove a tool, switch between **Add Tool** and **Added**.
9. Click **Save**.

## Add Salesforce MCP Server Tools That Map to Agents

You can add tools that map to your agents. You can add multiple tools based on the same agent and edit the tools to customize them. These tools make your Agentforce agents available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Select the **Salesforce** tab.
3. Select the MCP server to add tools to.
4. Make sure to deactivate the MCP server if it's active.
5. Click **Add Server Assets**, and then select **Add Tools**.
6. Select the **Agentforce agents** list view for the items you want to add tools from.
7. Select an agent.
8. Click **Add as tool**.
    
    You can add the same agent multiple times as a tool. This duplicates the tool information and gives a unique name to each occurrence.
9. Click **Save**.
    
    After you save the tools, you can edit or remove them. Removing a tool also removes its edits.

## Add Salesforce MCP Server Tools That Map to Prompt Templates

You can add tools that map to your prompt templates. These tools make your prompt templates available through Salesforce-hosted MCP servers to external clients like Claude or ChatGPT.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Select the **Salesforce** tab.
3. Select the custom MCP server to add tools to.
4. Make sure to deactivate the MCP server if it's active.
5. Click **Add Server Assets**, and then select **Add Tools**.
6. Select the **Prompts** list view and then select a prompt template.
7. To add or remove a tool, switch between **Add Tool** and **Added**.
8. Click **Save**.

## Add Annotations to Tools

Add annotations to your tools to give hints about their behavior. Examples of annotations you can select are Read-only, Destructive, Idempotent, and Open-world.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Select the **Salesforce** tab.
3. Select an MCP server and then select its **Tools** tab.
4. Make sure to deactivate the MCP server if it's active.
5. Select the annotations that you want to add to the tool.
6. Click **Save**.

## Add Salesforce MCP Server Prompts from Prompt Builder

In the MCP server details, you can add the prompts that you allow the MCP server to use.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Select the **Salesforce** tab.
3. Select the Salesforce MCP server to add prompts to.
4. Make sure to deactivate the MCP server if it's active.
5. Click **Add Server Assets**, and then select **Add Prompts**.
    
    The page shows all prompts available from Prompt Builder.
6. Find a prompt or click **Create Prompt** to create a prompt in Prompt Builder. See [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US).
7. Select a prompt.
8. To add or remove a prompt, switch between **Add Prompt** and **Added**.

## Add Salesforce MCP Server Assets from Other MCP Servers

Add tools and prompts to your MCP server from other MCP servers. While all tools from the originating server are visible, only tools based on OAS operations are available to add.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. Select the **Salesforce** tab.
3. Select the Salesforce MCP server to add assets to.
4. Make sure to deactivate the MCP server if it's active.
5. Click **Add Server Assets**, and then select **Add from Server**.
    
    The list view defaults to all standard MCP servers.
6. To filter the list of MCP servers, select a different list view.
7. Select an MCP server.
8. To add or remove a tool or prompt, switch between **Add Tool** and **Added**.

## Activate and Deactivate Custom Salesforce MCP Servers in API Catalog

Activate custom Salesforce MCP servers to use with Agentforce and other supported MCP clients. After you activate the servers, you can optionally add them to Agentforce Registry.

1. From Setup, in the Quick Find box, enter API Catalog, and then select **MCP Servers**.
2. To activate an MCP server, click **Activate**.
3. To deactivate an MCP server, select an active server that isn’t in use, and then click **Deactivate**.
    
    Tools from this MCP server stop running until you reactivate it.

#### See Also

- [_Salesforce Hosted MCP Servers Guide_: Custom MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/custom-servers.html)
- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [_Agentforce Developer Guide_: InvocableMethod Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm)
- [_Agentforce Developer Guide_: MCP Solutions](https://developer.salesforce.com/docs/ai/agentforce/guide/mcp.html)