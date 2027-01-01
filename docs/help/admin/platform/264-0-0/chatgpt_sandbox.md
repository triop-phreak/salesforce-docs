---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7395513eb3f9bb3f5ffd197e4068c471f0c12f2c3b0406b62eca7572a94cd5d4
title: Test Salesforce in ChatGPT in a Sandbox (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/chatgpt_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.chatgpt_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c0b5956b2ed1a41e0d79d2ac3e6cb83fa4526b3dc1319120adc89d60517d0f2
description: Try Salesforce in ChatGPT with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect ChatGPT to your sandbox yourself. Register ChatGPT as an agent in the Headless Toolkit App, add your sandbox's Salesforce MCP server to ChatGPT, and then install the Salesforce plugin for its skills.
products:
  - Platform
release: "264"
---
# Test Salesforce in ChatGPT in a Sandbox (Beta)

Try Salesforce in ChatGPT with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect ChatGPT to your sandbox yourself. Register ChatGPT as an agent in the Headless Toolkit App, add your sandbox's Salesforce MCP server to ChatGPT, and then install the Salesforce plugin for its skills.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires ChatGPT Business or ChatGPT Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in ChatGPT is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## How Sandbox Setup Is Different

In production, Salesforce Go does most of the connection setup for you. In a sandbox, you do these tasks yourself.

- **Permission set**: Instead of the Salesforce in ChatGPT User permission set, you create your own permission set for your test users.
- **Connection**: Instead of the global managed external client app, you register ChatGPT as an agent in the Headless Toolkit App in your sandbox. You use the Headless Toolkit App only to get the consumer key and consumer secret that ChatGPT uses to connect.
- **ChatGPT**: You add your sandbox's Salesforce MCP server to ChatGPT as a custom MCP server. Then you install the Salesforce plugin for its skills, but you don't connect the plugin.

A sandbox setup doesn't carry over to production. To set up production, see [Set Up Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_setup.htm&release=264.0.0&type=5 "Give your teams access to their Salesforce data and skills in ChatGPT. Turn on Salesforce in ChatGPT in Salesforce Go, assign the permission set to ChatGPT users, then turn on the Salesforce plugin in your ChatGPT workspace.").

## Before You Begin

User Permissions Needed   
| To Do This | Where | You Need |
| --- | --- | --- |
| Activate the Salesforce MCP server | Salesforce sandbox | Customize Application user permission |
| Create permission sets | Salesforce sandbox | Manage Profiles and Permission Sets user permission |
| Assign permission sets | Salesforce sandbox | Assign Permission Sets user permission |
| Register ChatGPT as an agent | Salesforce sandbox | Headless Toolkit Manage permission set |
| Add a custom MCP server and install the Salesforce plugin | ChatGPT | Owner or admin role in the ChatGPT workspace. In ChatGPT Enterprise, an admin can also let other members add custom MCP servers. |

- **Cost**: Agentic identity is available in all sandboxes at no cost. You don't need Flex Credits to register an agent in a sandbox.
- **Test data**: Make sure that your sandbox has data that your test users can see.
- **ChatGPT workspace**: If your ChatGPT workspace already uses Salesforce in ChatGPT with your production org, you can use a separate ChatGPT workspace for testing. That way, your test setup and your production setup stay apart.

## Step 1: Activate the Salesforce MCP Server in Your Sandbox

1. From Setup, in the **Quick Find** box, enter MCP Servers and select **MCP Servers**.
2. Open **Salesforce MCP Server**, and activate it.
3. On the **Details** tab, under **Authentication Details**, copy the **Server URL**. You need it in step 3.

The server URL usually starts with `https://api.salesforce.com`. If Setup shows a different URL, use the URL from Setup.

## Step 2: Create a Permission Set for Your Test Users

This permission set controls who can connect ChatGPT to your sandbox. What each user can see and change in ChatGPT still depends on their Salesforce permissions.

1. Create a permission set with a label such as Salesforce in ChatGPT Sandbox User. The permission set doesn't need any permissions. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
2. Assign the permission set to your test users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

## Step 3: Start Adding the MCP Server in ChatGPT

To register ChatGPT in your sandbox, you need a callback URL from ChatGPT. Start adding the MCP server in ChatGPT to get the URL, and keep the dialog open.

1. In ChatGPT, open **Plugins**, click **+**, and then select **Add custom MCP server**.
2. Enter these values.
    - **Name**: A name that your test users recognize, such as Salesforce Sandbox
    - **Server URL**: The server URL from step 1
    - **Authentication**: **OAuth**
3. Open the advanced OAuth settings, and for **Registration method**, select **User-Defined OAuth Client**.
4. Copy the callback URL that ChatGPT shows.

## Step 4: Register ChatGPT as an Agent in Your Sandbox

In your sandbox, register ChatGPT in the Headless Toolkit App with OAuth 2.0 web server flow. Follow [Register an Agent with OAuth 2.0 Web Server Flow](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent_web_server_flow.htm&type=5&language=en_US), and use these values.

Agent Values for ChatGPT  
| Field | Value |
| --- | --- |
| Name | A name such as salesforce\_in\_chatgpt\_sandbox |
| Where does the agent run? | On a provider's server |
| How does this agent authenticate? | **With Salesforce (OAuth)** |
| Redirect URI | The ChatGPT callback URL from step 3 |
| Permission set | The permission set from step 2. We recommend that you select a permission set. If you don't, any user in your sandbox can authorize ChatGPT. |
| Scope | Optional. A scope limits what ChatGPT can do. It never gives ChatGPT more access than the user who logs in has. |

After you save the agent, copy its consumer key and consumer secret. Keep the consumer secret secure, and don't share it in chat or email.

## Step 5: Finish Adding the MCP Server in ChatGPT

1. In the ChatGPT dialog from Step 3, enter these values in the advanced OAuth settings.
    - **OAuth client ID**: The consumer key from Step 4
    - **OAuth client secret**: The consumer secret from Step 4
    - **Token endpoint auth method**: client\_secret\_post
    - **Default scopes**: mcp\_api and refresh\_token
    - **Base scopes**: Leave empty.
    - **OIDC enabled**: Leave unselected.
2. Review the warning, and select **I understand and want to continue**.
3. Click **Create as a plugin**.

## Step 6: Connect to Your Sandbox

1. In ChatGPT, open **Plugins**, and find the MCP server that you added, such as **Salesforce Sandbox**.
2. Connect it, and log in to your sandbox as a user who has the permission set from step 2.
3. To confirm that ChatGPT is connected to your sandbox, ask about a record that exists only in your sandbox.

## Step 7: Install the Salesforce Plugin Without Connecting It

The MCP server that you added gives ChatGPT access to your sandbox data, but not to the Salesforce skills. To get the skills, a ChatGPT workspace admin installs the Salesforce plugin. The skills then work with your sandbox connection.

1. In ChatGPT, find the **Salesforce** plugin by Salesforce.
2. Install the plugin, and check that the Salesforce skills appear in the plugin's skills list.
3. Don't connect the plugin to Salesforce. The plugin connects to your production org, not your sandbox.

If you already connected the plugin, disconnect your account in the plugin's settings. Don't uninstall the plugin, because you need it for the skills.

## Step 8: Try It Out

To make sure that your prompt goes to your sandbox, select the connection yourself.

1. In a new chat, click **+** in the message box.
2. Select your sandbox MCP server, such as **Salesforce Sandbox**, and the **Salesforce** plugin.
3. Enter a prompt, such as Give me my daily briefing or Review my pipeline and flag the deals most at risk this quarter.

To see which Salesforce skill ran, expand the response.

## Troubleshoot Sandbox Setup

 
| Problem | Solution |
| --- | --- |
| Login fails with a redirect\_uri\_mismatch error. | The redirect URI for the agent doesn't match the URL that ChatGPT sent. Copy the `redirect_uri` value from the address bar of the error page, and add it to the agent in the Headless Toolkit App. Wait about 10 minutes, and then try again in a private browser window. |
| Login says that the user isn't approved. | The user doesn't have the permission set that you selected for the agent. Assign the permission set from step 2, and log in again. |
| You can't find the Headless Toolkit App. | Make sure that you have the Headless Toolkit Manage permission set. |
| ChatGPT connects, but no Salesforce skills run. | Install the Salesforce plugin, and check that its skills list isn't empty. See step 7. |
| Answers come from your production org. | If you connected the Salesforce plugin, disconnect your account in the plugin's settings. Before you send a prompt, select your sandbox MCP server and the Salesforce plugin. Also check that the server URL in ChatGPT is the URL from your sandbox. The sandbox server URL includes `/sandbox/`. |
| Answers don't include any data. | ChatGPT shows only the data that the user can see in Salesforce, narrowed by any scope that you set for the agent. Make sure that your sandbox has data that the user can see. |