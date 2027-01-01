---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f584052e9a1614c3bb9fbdb25d0f13c31769db5b0459af30c95abe0b5a9aacb1
title: Test Salesforce in Grok Bot in a Sandbox (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/grok_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.grok_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75dc4f0d5d917829d92d48a1bc236b835d4cd055d832cfcd3fac65210dd1f8ae
description: Try Salesforce in Grok Bot with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Grok Bot to your sandbox yourself. Register Grok Bot as an agent in the Headless Toolkit App, and then connect Grok Bot to your sandbox's Salesforce MCP server.
products:
  - Platform
release: "264"
---
# Test Salesforce in Grok Bot in a Sandbox (Beta)

Try Salesforce in Grok Bot with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Grok Bot to your sandbox yourself. Register Grok Bot as an agent in the Headless Toolkit App, and then connect Grok Bot to your sandbox's Salesforce MCP server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Grok Bot license from SpaceXSI</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Grok Bot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## How Sandbox Setup Is Different

In production, Salesforce Go does most of the connection setup for you. In a sandbox, you do these tasks yourself.

- **Permission set**: Instead of the Salesforce in Grok Bot User permission set, you create your own permission set for your test users.
- **Connection**: Instead of the SpaceXSI Grok Bot Integration external client app, you register Grok Bot as an agent in the Headless Toolkit App in your sandbox. You use the Headless Toolkit App to get the consumer key and consumer secret that Grok Bot uses to connect.
- **Grok Bot**: You connect Grok Bot to Salesforce the same way as in production, but with your sandbox's values.

A sandbox setup doesn't carry over to production. To set up production, see [Set Up Salesforce in Grok Bot (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_setup.htm&release=264.0.0&type=5 "Give your sales team their Salesforce data and skills in Grok Bot. Turn on Salesforce in Grok Bot (Beta) from Salesforce Go, and then connect Grok Bot to Salesforce.").

## Before You Begin

User Permissions Needed   
| To Do This | Where | You Need |
| --- | --- | --- |
| Activate the Salesforce MCP server | Salesforce sandbox | Customize Application user permission |
| Create permission sets | Salesforce sandbox | Manage Profiles and Permission Sets user permission |
| Assign permission sets | Salesforce sandbox | Assign Permission Sets user permission |
| Register Grok Bot as an agent | Salesforce sandbox | Headless Toolkit Manage permission set |
| Add the Salesforce in Grok Bot plugin and enter the connection values | Cursor dashboard | Grok Bot org admin or team admin |

- **Cost**: Agentic identity is available in all sandboxes at no cost. You don't need Flex Credits to register an agent in a sandbox.
- **Test data**: Make sure that your sandbox has data that your test users can see.
- **Grok Bot team**: The plugin's connection values apply to everyone on a Grok Bot team. If a team already uses Salesforce in Grok Bot with your production org, use a separate team for testing. Otherwise, your sandbox values replace your production values.

## Step 1: Activate the Salesforce MCP Server in Your Sandbox

1. From Setup, in the **Quick Find** box, enter MCP Servers, and then select **MCP Servers**.
2. Open **Salesforce MCP Server**, and activate it.
3. On the **Details** tab, under **Authentication Details**, copy the **Server URL**. You need it in step 4.

The sandbox server URL usually starts with `https://api.salesforce.com` and includes `/sandbox/`. If Setup shows a different URL, use the URL from Setup.

## Step 2: Create a Permission Set for Your Test Users

This permission set controls who can connect Grok Bot to your sandbox. What each user can see and change in Grok Bot still depends on their Salesforce permissions.

1. Create a permission set with a label such as Salesforce in Grok Bot Sandbox User. The permission set doesn't need any permissions. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
2. Assign the permission set to your test users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

## Step 3: Register Grok Bot as an Agent in Your Sandbox

In your sandbox, register Grok Bot in the Headless Toolkit App with OAuth 2.0 web server flow. Follow [Register an Agent with OAuth 2.0 Web Server Flow](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent_web_server_flow.htm&type=5&language=en_US), and use these values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Agent Values for Grok Bot">
        <caption>Agent Values for Grok Bot</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13507e335">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13507e338">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e335 ">Name</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e338 ">A name such as <kbd>salesforce_in_grok_sandbox</kbd></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e335 ">Where does the agent run?</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e338 ">On a provider's server</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e335 ">How does this agent authenticate?</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e338 "><strong class="uicontrol">With Salesforce (OAuth)</strong></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e335 ">Redirect URI</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e338 ">
              <p>Add both URIs.</p>
              <ul>
                <li><code>https://www.cursor.com/agents/mcp/oauth/callback</code></li>

                <li><code>https://www.cursor.com/bot/mcp/oauth/callback</code> (Grok Bot
                  mobile)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e335 ">Permission set</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e338 ">The permission set from step 2. We recommend that you select a permission set.
              If you don't, any user in your sandbox can authorize Grok Bot.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e335 ">Scope</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d13507e338 ">Optional. A scope limits what Grok Bot can do. It never gives Grok Bot more access
              than the user who logs in has.</td>

          </tr>
        </tbody>
      </table>

Grok Bot uses the **Access Salesforce hosted MCP servers** (`mcp_api`) and **Perform requests at any time** (`refresh_token`, `offline_access`) OAuth scopes.

After you save the agent, copy its consumer key and consumer secret. If someone else connects Grok Bot in step 4, share these values with them securely. Don't send the consumer secret in chat or email.

## Step 4: Connect Grok Bot to Your Sandbox

For more detail on each step, see [Connect Grok Bot to Salesforce (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_connect.htm&release=264.0.0&type=5 "In your Cursor dashboard, add the Salesforce in Grok Bot plugin to your team, and then enter the consumer key and secret from your Salesforce admin.").

1. From your Cursor dashboard, under **Customizations**, go to **Plugins**. Check that your workspace matches your test team.
2. Click **Create**, and then select **Browse Plugins**. Next to **Salesforce in Grok Bot**, click **Add**.
3. Next to **Salesforce in Grok Bot**, click **...**, and then select **View Details**.
4. At the top of the window, next to the close button, click **...**, and then select **Configure Variables**.
5. Enter these values.
    - **Consumer Key**: The consumer key from step 3
    - **Consumer Secret**: The consumer secret from step 3
    - **MCP Server URL**: The server URL from step 1
6. Click **Save**.

A new agent can take about 10 minutes to start working.

## Step 5: Try It Out

1. Have a test user log in to Salesforce from Grok Bot with their sandbox credentials. See [Log In to Salesforce in Grok Bot (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_log_in.htm&release=264.0.0&type=5 "Connect Grok Bot to your Salesforce account so you can work with your Salesforce data in Grok Bot.").
2. To confirm that Grok Bot is connected to your sandbox, ask about a record that exists only in your sandbox.

## Troubleshoot Sandbox Setup

 
| Problem | Solution |
| --- | --- |
| Login fails with a redirect\_uri\_mismatch error. | The redirect URI for the agent doesn't match the URL that Grok Bot sent. Copy the `redirect_uri` value from the address bar of the error page, and add it to the agent in the Headless Toolkit App. Wait about 10 minutes, and then try again in a private browser window. |
| Login fails because the user doesn't have access. | The user doesn't have the permission set that you selected for the agent. Assign the permission set from step 2, and log in again. |
| You can't find the Headless Toolkit App. | Make sure that you have the Headless Toolkit Manage permission set. |
| Answers come from your production org. | Make sure that the plugin's variables use the consumer key, consumer secret, and server URL from your sandbox. The sandbox server URL includes `/sandbox/`. |
| Answers don't include any data. | Grok Bot shows only the data that the user can see in Salesforce, narrowed by any scope that you set for the agent. Make sure that your sandbox has data that the user can see. |