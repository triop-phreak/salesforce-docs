---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01e113f1e0035ea58ce67446ae3b073dab65ae4d7c59cfe296a021f9909d99a0
title: Connect an AI Client to the Headless 360 MCP Server (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_apps_connect_ai_client_howto.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_connect_ai_client_howto.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bbbb34802888eeb762d553e1078fda2af7ae09cfc2db50a196835615e2772a7
description: Connect an AI client, such as Claude Desktop or Cursor, to the Headless 360 MCP Server (Beta) so you can build and publish Tableau Next Data Apps.
products:
  - Tableau Next
release: "264"
---
# Connect an AI Client to the Headless 360 MCP Server (Beta)

Connect an AI client, such as Claude Desktop or Cursor, to the Headless 360 MCP Server (Beta) so you can build and publish Tableau Next Data Apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9937e58">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9937e58 ">To connect an AI client to the Headless 360 MCP Server (Beta):</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9937e58 ">Modify All Data OR Manage Connected Apps</td>

            </tr>
          </tbody>
        </table>

Before you connect your AI client, get the server URL for your org type. For more info, see [Headless 360 MCP Server (Beta)](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html?utm_source=chatgpt.com).

- **[Connect Claude Desktop to the Headless 360 MCP Server (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_connect_ai_client_howto.htm&release=264.0.0&type=5)**  
    If you’re using Claude Desktop, complete these steps to connect to a Salesforce org through the Headless 360 MCP Server.
- **[Connect Cursor to the Headless 360 MCP Server (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_connect_ai_client_howto.htm&release=264.0.0&type=5)**  
    If you’re using Cursor, complete these steps to connect to a Salesforce org through the Headless 360 MCP Server.

## Connect Claude Desktop to the Headless 360 MCP Server (Beta)

If you’re using Claude Desktop, complete these steps to connect to a Salesforce org through the Headless 360 MCP Server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9937e165">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9937e165 ">To connect an AI client to the Headless 360 MCP Server (Beta):</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9937e165 ">Modify All Data OR Manage Connected Apps</td>

              </tr>
            </tbody>
          </table>

1. In Claude Desktop, open **Customize**, and then click **Connectors**.
2. Click **Add a custom connector**.
3. Enter a connector name, such as Headless 360 MCP Server, and the Headless 360 MCP Server URL for your org.
4. Configure authentication:
    1. For **Authentication**, select **Sign-in now**.
    2. For **OAuth Client**, select **Use your own OAuth Client**.
    3. Enter the Consumer Key provided by your administrator as the OAuth client ID. Leave the OAuth client secret blank.
5. Click **Connect** next to the connector you added. When prompted in your browser, sign in to the Salesforce org that hosts the Headless 360 MCP Server.
6. When sign-in is complete, close the browser window as directed and return to Claude Desktop.
7. From **Customize**, open **Connectors**, and verify that the connector appears with the name you assigned.
8. In the chat where you want to build a data app, open the **+** menu, select Connectors, and turn on the connector you added.

## Connect Cursor to the Headless 360 MCP Server (Beta)

If you’re using Cursor, complete these steps to connect to a Salesforce org through the Headless 360 MCP Server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9937e343">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9937e343 ">To connect an AI client to the Headless 360 MCP Server (Beta):</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9937e343 ">Modify All Data OR Manage Connected Apps</td>

              </tr>
            </tbody>
          </table>

Ask your administrator to add these callback URLs to the external client app before you connect Cursor to a Salesforce org:

- For a local setup, add `http://localhost:8787/callback` and `cursor://anysphere.cursor-mcp/oauth/callback`.
- If you authenticate through Cursor cloud, add `https://www.cursor.com/agents/mcp/oauth/callback`.

Complete these steps to connect to a Salesforce org:

1. From the **Cursor** menu, select **Settings** | **Cursor Settings** | **Tools & MCP**.
2. Click **New MCP Server**.
3. In mcp.json, add this configuration inside the `mcpServers` object:
    
    ```json
    "Headless360MCP": {
          "url": "MCP_SERVER_URL",
          "auth": {
          "CLIENT_ID": "OAUTH_CLIENT_ID"
          }
          }
    ```
4. Update the configuration:
    1. Replace `MCP_SERVER_URL` with the Headless 360 MCP Server URL for your org.
    2. Replace `OAUTH_CLIENT_ID` with the Consumer Key provided by your administrator.
    3. Optionally, replace `Headless360MCP` with a display name for the server.
5. Save your changes to mcp.json.
6. Click **Authenticate** for the server you added.
7. In the browser window that opens, sign in to the org you’re connecting to. Review the access request, and then click **Allow**.
8. Return to Cursor, and confirm that the authenticated server appears. If you don’t see it, click **Show more**.