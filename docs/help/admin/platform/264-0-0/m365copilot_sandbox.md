---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e66ad2ea2d8424554b58508e78a8205e3fe3f853070bbf59f9961d60a3a746e
title: Test Salesforce in Microsoft Copilot in a Sandbox (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/m365copilot_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.m365copilot_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf65ed7a06b85289027dfa0bef13d1715ecdc5764b9b74afaba28330fd3c38df
description: Try Salesforce in Microsoft Copilot with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Microsoft 365 Copilot to your sandbox yourself. Register Microsoft 365 Copilot as an agent in the Headless Toolkit App, and then connect Microsoft 365 Copilot to your sandbox's Salesforce MCP server.
products:
  - Platform
release: "264"
---
# Test Salesforce in Microsoft Copilot in a Sandbox (Beta)

Try Salesforce in Microsoft Copilot with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Microsoft 365 Copilot to your sandbox yourself. Register Microsoft 365 Copilot as an agent in the Headless Toolkit App, and then connect Microsoft 365 Copilot to your sandbox's Salesforce MCP server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Microsoft 365 Copilot license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Microsoft Copilot is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## How Sandbox Setup Is Different

In production, Salesforce Go does most of the connection setup for you. In a sandbox, you do these tasks yourself.

- **Permission set**: Instead of the Salesforce in Microsoft Copilot User permission set, you create your own permission set for your test users.
- **Connection**: Instead of the Microsoft Copilot Integration external client app, you register Microsoft 365 Copilot as an agent in the Headless Toolkit App in your sandbox. You use the Headless Toolkit App to get the consumer key and consumer secret that Microsoft 365 Copilot uses to connect.
- **Microsoft 365 Copilot**: You connect Microsoft 365 Copilot to Salesforce the same way as in production, but with your sandbox's values.

A sandbox setup doesn't carry over to production. To set up production, see [Set Up Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_setup.htm&release=264.0.0&type=5 "Set up Salesforce in Microsoft Copilot (Beta) so your users can work with Salesforce data and skills in Microsoft 365 Copilot. Turn it on in Salesforce Go, and then add the connector in the Microsoft 365 admin center.").

## Before You Begin

User Permissions Needed   
| To Do This | Where | You Need |
| --- | --- | --- |
| Activate the Salesforce MCP server | Salesforce sandbox | Customize Application user permission |
| Create permission sets | Salesforce sandbox | Manage Profiles and Permission Sets user permission |
| Assign permission sets | Salesforce sandbox | Assign Permission Sets user permission |
| Register Microsoft 365 Copilot as an agent | Salesforce sandbox | Headless Toolkit Manage permission set |
| Add the Salesforce (beta) connector | Microsoft 365 admin center | Tenant administrator or Copilot administrator role |

- **Cost**: Agentic identity is available in all sandboxes at no cost. You don't need Flex Credits to register an agent in a sandbox.
- **Test data**: Make sure that your sandbox has data that your test users can see.
- **Production connection**: If Microsoft 365 Copilot already connects to your production org, share the sandbox connector only with your test users.

## Step 1: Activate the Salesforce MCP Server in Your Sandbox

1. From Setup, in the **Quick Find** box, enter MCP Servers, and then select **MCP Servers**.
2. Open **Salesforce MCP Server**, and activate it.

## Step 2: Create a Permission Set for Your Test Users

This permission set controls who can connect Microsoft 365 Copilot to your sandbox. What each user can see and change in Microsoft 365 Copilot still depends on their Salesforce permissions.

1. Create a permission set with a label such as Salesforce in Microsoft Copilot Sandbox User. The permission set doesn't need any permissions. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
2. Assign the permission set to your test users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

## Step 3: Register Microsoft 365 Copilot as an Agent in Your Sandbox

In your sandbox, register Microsoft 365 Copilot in the Headless Toolkit App with OAuth 2.0 web server flow. Follow [Register an Agent with OAuth 2.0 Web Server Flow](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent_web_server_flow.htm&type=5&language=en_US), and use these values.

Agent Values for Microsoft 365 Copilot  
| Field | Value |
| --- | --- |
| Name | A name such as salesforce\_in\_copilot\_sandbox |
| Where does the agent run? | On a provider's server |
| How does this agent authenticate? | **With Salesforce (OAuth)** |
| Redirect URI | `https://teams.microsoft.com/api/platform/v1.0/oAuthRedirect` |
| Permission set | The permission set from step 2. We recommend that you select a permission set. If you don't, any user in your sandbox can authorize Microsoft 365 Copilot. |
| Scope | Optional. A scope limits what Microsoft 365 Copilot can do. It never gives Microsoft 365 Copilot more access than the user who logs in has. |

Microsoft 365 Copilot uses the **Access Salesforce hosted MCP servers** (`mcp_api`) and **Perform requests at any time** (`refresh_token`, `offline_access`) OAuth scopes.

After you save the agent, copy its consumer key and consumer secret. If someone else connects Microsoft 365 Copilot in step 4, share these values with them securely. Don't send the consumer secret in chat or email.

## Step 4: Connect Microsoft 365 Copilot to Your Sandbox

For more detail on each step, see [Connect Microsoft 365 Copilot to the Salesforce MCP Server (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_connect.htm&release=264.0.0&type=5 "In the Microsoft 365 admin center, add the Salesforce (beta) connector, enter the credentials from your External Client App, and authorize the connection. Microsoft 365 Copilot then reaches your Salesforce data through the Salesforce MCP server."). Before you begin, allow pop-up windows in your browser.

1. In the Microsoft 365 admin center, go to **Copilot** > **Connectors**.
2. Click **Add connection**, search for **Salesforce (beta)**, and select it. Don't select the Microsoft connector for Salesforce, which is a different product.
3. For **Authentication type**, select **OAuth 2.0**.
4. Enter these values.
    - Client ID: The consumer key from step 3
    - Client secret: The consumer secret from step 3
5. Click **Authorize**, and log in to your sandbox as a user who has the permission set from step 2.
6. Choose specific users and groups, and select your test users.
7. Click **Create**.

The connector can take about 30 minutes to become available.

## Step 5: Try It Out

1. Have a test user log in to Salesforce from Microsoft 365 Copilot with their sandbox credentials. See [Log In to Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_sign_in.htm&release=264.0.0&type=5 "Connect your Salesforce account to Microsoft 365 Copilot so that you can work with your Salesforce data in Copilot.").
2. To confirm that Microsoft 365 Copilot is connected to your sandbox, ask about a record that exists only in your sandbox.

## Troubleshoot Sandbox Setup

 
| Problem | Solution |
| --- | --- |
| Login fails with a redirect\_uri\_mismatch error. | The redirect URI for the agent doesn't match the URL that Microsoft 365 Copilot sent. Copy the `redirect_uri` value from the address bar of the error page, and add it to the agent in the Headless Toolkit App. Wait about 10 minutes, and then try again in a private browser window. |
| Login fails because the user doesn't have access. | The user doesn't have the permission set that you selected for the agent. Assign the permission set from step 2, and log in again. |
| You can't find the Headless Toolkit App. | Make sure that you have the Headless Toolkit Manage permission set. |
| Answers come from your production org. | Make sure that you logged in to your sandbox, not your production org, when you authorized the connector. |
| Answers don't include any data. | Microsoft 365 Copilot shows only the data that the user can see in Salesforce, narrowed by any scope that you set for the agent. Make sure that your sandbox has data that the user can see. |