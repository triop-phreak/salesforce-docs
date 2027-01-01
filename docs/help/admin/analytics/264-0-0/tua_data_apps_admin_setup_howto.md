---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0071df5a9a8262cb3611144738c48aa8f4303f89e60806bf2e1ee954b876fa79
title: Administrator Setup for Tableau Next Data Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_apps_admin_setup_howto.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_admin_setup_howto.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d62c8ffc95ec1bcb9b1dc07c22abfe79501ff4ad36fbaf4d049d44e32b946fb1
description: As an admin, configure access to the Headless 360 MCP Server so users can build and publish apps from an AI client.
products:
  - Tableau Next
release: "264"
---
# Administrator Setup for Tableau Next Data Apps

As an admin, configure access to the Headless 360 MCP Server so users can build and publish apps from an AI client.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note To turn off Tableau Next Data Apps, which is on by default, go to **Administration** | **Settings** | **General** in Tableau Next and set **Data Apps** to **Off**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Before you begin setup for Tableau Next Data Apps, ensure these prerequisites are met in each Salesforce org where users will build and publish Tableau Next Data Apps through an AI client.

- [Enable Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US) for your Salesforce org.
- [Enable Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_tableau.htm&type=5&language=en_US) for your Salesforce org.
- Route your Salesforce org's My Domain URLs through [Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network_route_my_domain.htm&type=5&language=en_US).

- **[Enable the Headless 360 MCP Server](https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_admin_setup_howto.htm&release=264.0.0&type=5)**  
    Connecting an AI client to an org requires an active Headless 360 MCP Server. Activate the Headless 360 MCP Server in each Salesforce org where users build and publish Tableau Next Data Apps.
- **[Create an External Client App](https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_admin_setup_howto.htm&release=264.0.0&type=5)**  
    Connecting an AI client, such as Claude, to an org requires an external client app for authentication.
- **[Share the Consumer Key with Users](https://help.salesforce.com/s/articleView?id=analytics.tua_data_apps_admin_setup_howto.htm&release=264.0.0&type=5)**  
    Users connecting an AI client to a Salesforce org use the external client app’s Consumer Key to authenticate.

## Enable the Headless 360 MCP Server

Connecting an AI client to an org requires an active Headless 360 MCP Server. Activate the Headless 360 MCP Server in each Salesforce org where users build and publish Tableau Next Data Apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8414e183">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8414e183 ">To activate Headless 360 MCP Server:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8414e183 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

              </tr>
            </tbody>
          </table>

To connect an AI client to an org, activate the server in that org using these steps:

1. From **Setup**, in the **Quick Find** box, enter MCP Servers, and then select **MCP Servers**.
2. Find `headless-360` in the list of servers.
3. Click **Activate**.

## Create an External Client App

Connecting an AI client, such as Claude, to an org requires an external client app for authentication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8414e301">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8414e301 ">To create local external client apps:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8414e301 ">Create, edit, and delete External Client Apps permission set</td>

              </tr>
            </tbody>
          </table>

To configure an external client app for Claude, complete these steps in the Salesforce org that users will connect to:

1. From **Setup**, in the **Quick Find** box, enter External Client App Manager, and then select **External Client App Manager**.
2. Click **New External Client App**.
3. Under **Basic Information**:
    1. Enter an app name, such as Claude MCP Client.
    2. Enter a contact email.
    3. Leave **Distribution State** set to **Local**.
4. Expand **API (Enable OAuth Settings)**, and select **Enable OAuth**.
5. For **Callback URL**, enter the URL for your AI client.
    
    - For Claude Desktop, use `https://claude.ai/api/mcp/auth_callback`.
    - For other AI clients, use the callback URL listed in your client’s setup instructions.
6. Select these OAuth scopes:
    
    - **Perform requests at any time (refresh\_token, offline\_access)**
    - **Access Salesforce hosted MCP servers (mcp\_api)**
7. Under **Security**, select **Require PKCE** and **Issue JWT-based access tokens for named users**.
8. Deselect **Require secret for Web Server Flow** and **Require secret for Refresh Token Flow**.
9. Click **Create**.

## Share the Consumer Key with Users

Users connecting an AI client to a Salesforce org use the external client app’s Consumer Key to authenticate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8414e538">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8414e538 ">To manage external client apps’ consumer keys:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8414e538 ">Modify All Data OR Manage Connected Apps</td>

              </tr>
            </tbody>
          </table>

To provide users with the Consumer Key for connecting Claude to a Salesforce org, complete these steps:

1. From **Setup**, in the **Quick Find** box, enter External Client App Manager, and then select **External Client App Manager**.
2. Open the external client app you created.
3. Click the **Settings** tab.
4. Expand **OAuth Settings**, and click **Consumer Key and Secret**.
5. Enter the verification code sent to your email.
6. Copy the **Consumer Key** and share it with users who will connect to the org.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)
    
    Note Don’t share the consumer secret with users.

Keep in mind that a new external client app can take a while to become active. If users’ first sign-in fails, wait a few minutes and try again.