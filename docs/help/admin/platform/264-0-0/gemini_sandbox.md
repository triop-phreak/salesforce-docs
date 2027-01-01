---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 654935ccf7b877b67a3e06f18163127d4a86beaf6917a9bb187479d4cf9c785f
title: Test Salesforce in Google Gemini in a Sandbox (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/gemini_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.gemini_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c937c659120a92b2e06cf40dedf624ca91f77150724590770dcf2596b9641f10
description: Try Salesforce in Google Gemini with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Gemini to your sandbox yourself. Register Gemini as an agent in the Headless Toolkit App, and then connect Gemini to your sandbox's Salesforce MCP server.
products:
  - Platform
release: "264"
---
# Test Salesforce in Google Gemini in a Sandbox (Beta)

Try Salesforce in Google Gemini with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect Gemini to your sandbox yourself. Register Gemini as an agent in the Headless Toolkit App, and then connect Gemini to your sandbox's Salesforce MCP server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires a Gemini Agent edition</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in Google Gemini is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## How Sandbox Setup Is Different

In production, Salesforce Go does most of the connection setup for you. In a sandbox, you do these tasks yourself.

- **Permission set**: Instead of the Salesforce in Gemini User permission set, you create your own permission set for your test users.
- **Connection**: Instead of the Google Gemini Integration external client app, you register Gemini as an agent in the Headless Toolkit App in your sandbox. You use the Headless Toolkit App to get the consumer key and consumer secret that Gemini uses to connect.
- **Gemini**: You connect Gemini to Salesforce the same way as in production, but with your sandbox's values.

A sandbox setup doesn't carry over to production. To set up production, see [Set Up Salesforce in Google Gemini (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_setup.htm&release=264.0.0&type=5 "Give your team their Salesforce data and skills in the Gemini agent. Turn on Salesforce in Google Gemini (Beta) from Salesforce Go, get the consumer key and secret for your Gemini admin, and then connect the Gemini agent to Salesforce.").

## Before You Begin

User Permissions Needed   
| To Do This | Where | You Need |
| --- | --- | --- |
| Activate the Salesforce MCP server | Salesforce sandbox | Customize Application user permission |
| Create permission sets | Salesforce sandbox | Manage Profiles and Permission Sets user permission |
| Assign permission sets | Salesforce sandbox | Assign Permission Sets user permission |
| Register Gemini as an agent | Salesforce sandbox | Headless Toolkit Manage permission set |
| Add the Salesforce Headless 360 connector | Gemini | Gemini admin |

- **Cost**: Agentic identity is available in all sandboxes at no cost. You don't need Flex Credits to register an agent in a sandbox.
- **Test data**: Make sure that your sandbox has data that your test users can see.
- **Production connection**: If Gemini already connects to your production org, give the sandbox connector a name that your test users recognize, such as Salesforce Sandbox, and share it only with your test users.

## Step 1: Activate the Salesforce MCP Server in Your Sandbox

1. From Setup, in the **Quick Find** box, enter MCP Servers, and then select **MCP Servers**.
2. Open **Salesforce MCP Server**, and activate it.

## Step 2: Create a Permission Set for Your Test Users

This permission set controls who can connect Gemini to your sandbox. What each user can see and change in Gemini still depends on their Salesforce permissions.

1. Create a permission set with a label such as Salesforce in Google Gemini Sandbox User. The permission set doesn't need any permissions. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
2. Assign the permission set to your test users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

## Step 3: Register Gemini as an Agent in Your Sandbox

In your sandbox, register Gemini in the Headless Toolkit App with OAuth 2.0 web server flow. Follow [Register an Agent with OAuth 2.0 Web Server Flow](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent_web_server_flow.htm&type=5&language=en_US), and use these values.

Agent Values for Gemini  
| Field | Value |
| --- | --- |
| Name | A name such as salesforce\_in\_gemini\_sandbox |
| Where does the agent run? | On a provider's server |
| How does this agent authenticate? | **With Salesforce (OAuth)** |
| Redirect URI | `https://vertexaisearch.cloud.google.com/oauth-redirect` |
| Permission set | The permission set from step 2. We recommend that you select a permission set. If you don't, any user in your sandbox can authorize Gemini. |
| Scope | Optional. A scope limits what Gemini can do. It never gives Gemini more access than the user who logs in has. |

Gemini uses the **Access Salesforce hosted MCP servers** (`mcp_api`) and **Perform requests at any time** (`refresh_token`, `offline_access`) OAuth scopes.

After you save the agent, copy its consumer key and consumer secret. If someone else connects Gemini in step 4, share these values with them securely. Don't send the consumer secret in chat or email.

## Step 4: Connect Gemini to Your Sandbox

For more detail on each step, see [Connect the Gemini Agent to Salesforce (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_connect.htm&release=264.0.0&type=5 "In Gemini, add the Salesforce Headless 360 connector with the consumer key and secret from your Salesforce admin. Then choose how the Gemini agent confirms changes to Salesforce records.").

1. In the Gemini app, go to **Connectors**.
2. Select **New data store**. Then search for and select **Salesforce Headless 360**, and click **Add data source**.
3. Under **Authentication settings**, select **OAuth 2.0 (Bring Your Own App)**.
4. Enter these values.
    - **Instance URL**: Your sandbox's My Domain URL
    - **Client ID**: The consumer key from step 3
    - **Client Secret**: The consumer secret from step 3
5. Click **Verify Auth**, log in to your sandbox, and accept the terms. Then click **Continue**.
6. Under **Entities to search**, select **Salesforce MCP**. In the **Actions** section, choose the Salesforce tools that the connector can use.
7. In the **Configuration** section, name your connector, such as Salesforce Sandbox. Then click **Create**.
8. Share the connector with your test users.

Your sandbox's My Domain URL looks like `https://MyDomainName--SandboxName.sandbox.my.salesforce.com`. To find it, from Setup in your sandbox, in the **Quick Find** box, enter My Domain, and then select **My Domain**.

## Step 5: Try It Out

1. Have a test user log in to Salesforce from Gemini with their sandbox credentials. See [Log In to Salesforce in Google Gemini (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_log_in.htm&release=264.0.0&type=5 "Connect the Gemini agent to your Salesforce account so that you can work with your Salesforce data in Gemini.").
2. To confirm that Gemini is connected to your sandbox, ask about a record that exists only in your sandbox.

## Troubleshoot Sandbox Setup

 
| Problem | Solution |
| --- | --- |
| Login fails with a redirect\_uri\_mismatch error. | The redirect URI for the agent doesn't match the URL that Gemini sent. Copy the `redirect_uri` value from the address bar of the error page, and add it to the agent in the Headless Toolkit App. Wait about 10 minutes, and then try again in a private browser window. |
| Login fails because the user doesn't have access. | The user doesn't have the permission set that you selected for the agent. Assign the permission set from step 2, and log in again. |
| You can't find the Headless Toolkit App. | Make sure that you have the Headless Toolkit Manage permission set. |
| Answers come from your production org. | Make sure that the connector's instance URL is your sandbox's My Domain URL. |
| Answers don't include any data. | Gemini shows only the data that the user can see in Salesforce, narrowed by any scope that you set for the agent. Make sure that your sandbox has data that the user can see. |