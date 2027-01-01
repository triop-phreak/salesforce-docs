---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 540ffee7d8e974b4df9f49035c69f7d530b140335d6ec584bf5b192d1c4bc128
title: Test Salesforce in AWS Quick in a Sandbox (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/awsquick_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.awsquick_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dec7dfc85d35b3a49b459e0a6e50c35614b639ba141517488a774a487e0dd89d
description: Try Salesforce in AWS Quick with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect AWS Quick to your sandbox yourself. Register AWS Quick as an agent in the Headless Toolkit App, and then connect AWS Quick to your sandbox's Salesforce MCP server.
products:
  - Platform
release: "264"
---
# Test Salesforce in AWS Quick in a Sandbox (Beta)

Try Salesforce in AWS Quick with sandbox data before you roll it out. Salesforce Go isn't available in sandboxes, so you connect AWS Quick to your sandbox yourself. Register AWS Quick as an agent in the Headless Toolkit App, and then connect AWS Quick to your sandbox's Salesforce MCP server.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires an AWS Quick Enterprise subscription</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in AWS Quick is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## How Sandbox Setup Is Different

In production, Salesforce Go does most of the connection setup for you. In a sandbox, you do these tasks yourself.

- **Permission set**: Instead of the Salesforce in AWS Quick User permission set, you create your own permission set for your test users.
- **Connection**: Instead of the AWS Quick Integration external client app, you register AWS Quick as an agent in the Headless Toolkit App in your sandbox. You use the Headless Toolkit App to get the consumer key and consumer secret that AWS Quick uses to connect.
- **AWS Quick**: You connect AWS Quick to Salesforce the same way as in production, but with your sandbox's values.

A sandbox setup doesn't carry over to production. To set up production, see [Set Up Salesforce in AWS Quick (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_setup.htm&release=264.0.0&type=5 "Set up Salesforce in AWS Quick (Beta) so your users can work with Salesforce data and skills from inside AWS Quick.").

## Before You Begin

User Permissions Needed   
| To Do This | Where | You Need |
| --- | --- | --- |
| Activate the Salesforce MCP server | Salesforce sandbox | Customize Application user permission |
| Create permission sets | Salesforce sandbox | Manage Profiles and Permission Sets user permission |
| Assign permission sets | Salesforce sandbox | Assign Permission Sets user permission |
| Register AWS Quick as an agent | Salesforce sandbox | Headless Toolkit Manage permission set |
| Create the Salesforce connector | AWS Quick | AWS Quick Author role or higher |

- **Cost**: Agentic identity is available in all sandboxes at no cost. You don't need Flex Credits to register an agent in a sandbox.
- **Test data**: Make sure that your sandbox has data that your test users can see.
- **Production connection**: If AWS Quick already connects to your production org, give the sandbox connector a name that your test users recognize, such as Salesforce Sandbox, and share it only with your test users.

## Step 1: Activate the Salesforce MCP Server in Your Sandbox

1. From Setup, in the **Quick Find** box, enter MCP Servers, and then select **MCP Servers**.
2. Open **Salesforce MCP Server**, and activate it.
3. On the **Details** tab, under **Authentication Details**, copy the **Server URL**. You need it in step 4.

The sandbox server URL usually starts with `https://api.salesforce.com` and includes `/sandbox/`. If Setup shows a different URL, use the URL from Setup.

## Step 2: Create a Permission Set for Your Test Users

This permission set controls who can connect AWS Quick to your sandbox. What each user can see and change in AWS Quick still depends on their Salesforce permissions.

1. Create a permission set with a label such as Salesforce in AWS Quick Sandbox User. The permission set doesn't need any permissions. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
2. Assign the permission set to your test users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US).

## Step 3: Register AWS Quick as an Agent in Your Sandbox

In your sandbox, register AWS Quick in the Headless Toolkit App with OAuth 2.0 web server flow. Follow [Register an Agent with OAuth 2.0 Web Server Flow](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_an_agent_web_server_flow.htm&type=5&language=en_US), and use these values.

Agent Values for AWS Quick  
| Field | Value |
| --- | --- |
| Name | A name such as salesforce\_in\_aws\_quick\_sandbox |
| Where does the agent run? | On a provider's server |
| How does this agent authenticate? | **With Salesforce (OAuth)** |
| Redirect URI | Your AWS Quick address for your region, followed by `/sn/oauthcallback`. For example, `https://us-east-1.quicksight.aws.amazon.com/sn/oauthcallback`. If you use AWS Quick in more than one AWS Region, add a redirect URI for each region. |
| Permission set | The permission set from step 2. We recommend that you select a permission set. If you don't, any user in your sandbox can authorize AWS Quick. |
| Scope | Optional. A scope limits what AWS Quick can do. It never gives AWS Quick more access than the user who logs in has. |

AWS Quick uses the **Access Salesforce hosted MCP servers** (`mcp_api`) and **Perform requests at any time** (`refresh_token`, `offline_access`) OAuth scopes.

After you save the agent, copy its consumer key and consumer secret. If someone else connects AWS Quick in step 4, share these values with them securely. Don't send the consumer secret in chat or email.

## Step 4: Connect AWS Quick to Your Sandbox

For more detail on each step, see [Connect AWS Quick to Salesforce (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_connect.htm&release=264.0.0&type=5 "In AWS Quick, create the Salesforce connector with your org's external client app. Then choose how AWS Quick handles Salesforce write actions, and roll out the connector to your users.").

1. In AWS Quick, click **Customize**, and then click **Connectors**.
2. Click **Create**, and select **Cloud connector**. Search for **Salesforce (Beta)**, and create the connector.
3. On the **Authenticate** page, enter a name for the connector, such as Salesforce Sandbox.
4. For **Auth configuration**, select **Custom OAuth app**. For **Connection type**, select **Public**.
5. Enter these values.
    - **Base URL**: Replace the prefilled value with the server URL from step 1.
    - **Client ID**: The consumer key from step 3
    - **Public OAuth client**: Leave unselected.
    - **Client secret**: The consumer secret from step 3
    - **Token URL**: `https://your-sandbox-my-domain/services/oauth2/token`
    - **Authorization URL**: `https://your-sandbox-my-domain/services/oauth2/authorize`
6. Check that the **Redirect URL** that AWS Quick shows exactly matches a redirect URI for the agent from step 3. If it doesn't, add it to the agent in the Headless Toolkit App.
7. Click **Continue**. When prompted, log in to your sandbox, and allow access.
8. On the **Permissions** page, choose how AWS Quick handles the Salesforce read and write tools.
9. On the **Share** page, share the connector with your test users. Then click **Done**.

Your sandbox's My Domain looks like `MyDomainName--SandboxName.sandbox.my.salesforce.com`. To find it, from Setup in your sandbox, in the **Quick Find** box, enter My Domain, and then select **My Domain**.

## Step 5: Try It Out

1. Have a test user log in to Salesforce from AWS Quick with their sandbox credentials. See [Log In to Salesforce in AWS Quick (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_log_in.htm&release=264.0.0&type=5 "Connect AWS Quick to your Salesforce account so you can work with your Salesforce data in AWS Quick.").
2. To confirm that AWS Quick is connected to your sandbox, ask about a record that exists only in your sandbox.

## Troubleshoot Sandbox Setup

 
| Problem | Solution |
| --- | --- |
| Login fails with a redirect\_uri\_mismatch error. | The redirect URI for the agent doesn't match the URL that AWS Quick sent. Copy the `redirect_uri` value from the address bar of the error page, and add it to the agent in the Headless Toolkit App. Wait about 10 minutes, and then try again in a private browser window. |
| Login fails because the user doesn't have access. | The user doesn't have the permission set that you selected for the agent. Assign the permission set from step 2, and log in again. |
| You can't find the Headless Toolkit App. | Make sure that you have the Headless Toolkit Manage permission set. |
| Answers come from your production org. | Make sure that the base URL is the server URL from step 1, and that the token URL and authorization URL use your sandbox's My Domain. The sandbox server URL includes `/sandbox/`. |
| Answers don't include any data. | AWS Quick shows only the data that the user can see in Salesforce, narrowed by any scope that you set for the agent. Make sure that your sandbox has data that the user can see. |