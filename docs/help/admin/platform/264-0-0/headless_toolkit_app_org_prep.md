---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b4e962261ea9fb37fc60dc48de11aae44fb3cc6e6994a54ab9d7b0ed3be906f
title: Prepare Your Org for the Headless Toolkit App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_org_prep.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e92cc442d97554aefa03ffad7d16e389ffa849d9b582a4cda2f7e75a4529c7e6
description: Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.
products:
  - Salesforce Platform
release: "264"
---
# Prepare Your Org for the Headless Toolkit App

Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

## Step 1: Confirm You Have Flex Credits and Digital Wallet

The Headless Toolkit App requires purchased Flex Credits and an active contract. Salesforce measures the work that third-party agents do in your org as an Agent Action. After your org uses its included Agent Actions, additional Agent Actions use Flex Credits. See [How Third-Party Agents Are Metered](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_meter_third_party_agents.htm&release=264.0.0&type=5 "An Agent Action is one metered action that a registered third-party agent performs in your org, such as reading a record, updating a record, or running a flow or Apex action. Learn how Salesforce counts the work that registered third-party agents perform as an Agent Action, how included Agent Actions and Flex Credits cover it, and how Flex Credits apply to Agent Tracing (Beta) data.").

1. **Check for Flex Credits.** From the App Launcher, find and select **Digital Wallet**. On the Digital Wallet home page, look for the Flex Credits consumption card.
2. **If you don't see Digital Wallet or the Flex Credits card, check your permissions.** Users with the System Administrator profile can open Digital Wallet. All other users need the `View Consumption` permission. For all Digital Wallet permissions, see [Digital Wallet Permissions](https://help.salesforce.com/s/articleView?id=xcloud.wallet_permissions.htm&type=5&language=en_US). If the card still doesn't appear, see [Troubleshoot Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_troubleshoot.htm&type=5&language=en_US).
3. **If your org doesn't have Flex Credits, contact your Salesforce account team to purchase them.** You can also get a [Salesforce Foundations](https://www.salesforce.com/crm/foundations/) SKU that includes a Flex Credits entitlement. Foundations is a no-cost suite of sales, service, marketing, and commerce capabilities on your existing CRM. To learn more about Salesforce Foundations, see [Discover Salesforce Foundations](https://help.salesforce.com/s/articleView?id=xcloud.base_discover.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note The Flex Credits and Digital Wallet requirement doesn't apply to Developer Edition orgs or sandboxes. Skip this step in those orgs.

## Step 2: Confirm Data 360 Is Turned On

Agent Tracing (Beta) stores agent activity in Data 360, and Digital Wallet requires Data 360. Salesforce automatically provisions Data 360 for most orgs, so you usually don't need to turn it on.

1. **Confirm that Data 360 is on.** From Setup, in the Quick Find box, enter Data Cloud Setup, and then check that Data 360 is turned on.
2. **If Data Cloud isn't turned on,** turn it on manually. This applies to orgs without automatic provisioning, Developer Edition orgs, and sandboxes.
    1. Make sure that you have the `System Administrator` profile and the `Data Cloud Architect` permission set. You need both to access Data Cloud Setup.
    2. From Setup, select **Data Cloud Setup** from the Setup menu. If you don't see this option, refresh your page or log out and log back in with your admin credentials.
    3. Click **Get Started**. Setup can take a few minutes. After it finishes, Data 360 admins can continue with configuration and user setup.

For more details, see [About Salesforce Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&language=en_US&type=5).

## Step 3: Assign Permissions to Manage Agents

Assign a permission set to the Salesforce admins who register and manage agents in the Headless Toolkit App. A permission set extends a user's access without changing their profile, and a user can have more than one. Only admins with the `Manage Users` user permission can assign the permission set to users who need access.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Set the list view to **All**.
3. Select the **Manage Headless Toolkit** permission set.
    
    It includes these user permissions:
    
    - `Access Headless Toolkit`: Gives admins access to the Headless Toolkit App in the App Launcher.
    - `Manage Agent Identity`: Gives access to Agent Identity and Agent Access, so the admin can give an agent an identity and define what it can access and do.
    - `View Agent Observability`: Gives access to Agent Tracing (Beta) to monitor agent activity.
4. Click **Manage Assignments**, and then click **Add Assignments**.
5. Select the admins who register and manage agents, click **Next**, and then click **Assign**.
6. Refresh your page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note No users have the `Manage Headless Toolkit` permission set by default.

## Step 4: Activate Salesforce Hosted MCP Servers

Salesforce Hosted MCP Servers give AI agents a secure, governed way to interact with Salesforce data and automation. Agent Identity requires them.

MCP servers are off in your org by default. A Salesforce admin turns them on before clients can connect. This is a security measure, because capabilities that expose org data to external systems require an intentional action from a Salesforce admin.

1. From Setup, in the Quick Find box, enter MCP Servers, and then select **MCP Servers** under API Catalog.
2. Review the list of available servers.
3. Turn on the servers that your team needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note If you don't see the Salesforce Servers tab under MCP Servers, your org is missing a backend permission that you can't assign yourself. Contact Salesforce Support to enable `MCPService_Permission`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note If you turned on an AI partner integration with Salesforce Go, Salesforce Go already activated the Salesforce MCP server. You can skip this step. See [Connect an AI Partner to Salesforce](https://help.salesforce.com/s/articleView?id=platform.what_salesforce_platform_is.htm&type=5&language=en_US).

For more details, see [Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/hosted-mcp-servers-overview.html).

## Step 5: Set Up Agent Tracing (Beta)

After you register your agent, track your agent's activity with Agent Tracing (Beta). Agent Tracing captures trace data for registered third-party agents. It sets up its own storage in Data Cloud, so you can see the data in the Headless Toolkit App.

1. In Setup, use the Quick Find box to search for and select **Agent Observability (Beta)**.
2. Under Turn On Agent Observability, click the toggle to turn on tracing spans.

Agent Tracing (Beta) stores trace and span data in your default Data Cloud data space. Your data model provisions in a few minutes, and data collection begins right after. Collection can take up to 30 minutes.

### Optional: Include Agentforce Agent Activity

If you also want Agent Tracing to show activity from first-party Agentforce agents, turn on Agent Platform Tracing. This step isn't needed for third-party agents.

1. From Setup, in the Quick Find box, enter Einstein Audit, Analytics, and Monitoring Setup, and then select **Einstein Audit, Analytics, and Monitoring Setup**.
2. Scroll down to the **Agentforce Session Tracing** toggle and turn it on. For details, see [Set Up Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&language=en_US&type=5).

## Step 6: Open the Headless Toolkit App

From the App Launcher, find and select the **Headless Toolkit App**. The app opens in a new window.

![Headless Toolkit App home page, showing Home, Secure, and Observe on the left navigation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/headless_toolkit_app/images/headless_toolkit_app_home.png)

## Optional Steps: Get Ready to Register

These steps aren't required to open the Headless Toolkit App. Completing them first means you have what you need when you register your first third-party agent.

## Step 7: Create a Permission Set for Your Agent

Create a permission set before you register an agent. During registration, you can select only from existing permission sets. Users who have the selected permission set can use the agent.

- **To create a permission set,** see [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US). Name a new permission set for the agent or task, not a job title, so you can find it in the list when you register.
- **To reuse a permission set,** select one that includes the users who need the agent.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)

Note If you turned on an AI partner integration with Salesforce Go, Salesforce Go created a permission set for that partner. Assign that permission set to the partner's users, and then select it when you register the agent. You don't need to create another one. See [Connect an AI Partner to Salesforce](https://help.salesforce.com/s/articleView?id=platform.what_salesforce_platform_is.htm&type=5&language=en_US).

## Step 8: Gather Your Third-Party Sign-In Details

A **third-party agent** is an AI agent that you, a partner, or another vendor builds outside Salesforce, such as Claude Cowork, Claude Code, Codex, Meta Muse, ChatGPT Dot, and Amazon Quick.

When you register a third-party agent, you choose how its users sign in. Collect the details for your sign-in method before you register.

- **If your agent signs in with OAuth:** Find the agent's redirect URL. The redirect URL is the web address where Salesforce sends users after they log in, so they land back in the agent. Check your agent provider's documentation to find the URL. You need it during registration.
- **If your agent signs in with Enterprise-Managed Authorization (EMA):** Find the agent's Federation ID. The Federation ID is a unique ID that matches a Salesforce user to the same person's account in your company's login system (identity provider). Check the identity provider's documentation to find the Federation ID. Salesforce uses it to recognize who is using the agent.

## Step 9: Create a Scope

After you get access to the Headless Toolkit App, you start with no scopes. A scope limits what an agent can access within the user's permissions. You can create a scope before or during registration, and you can reuse the same scope for several agents.

- To create a scope during registration, select Create a new scope when you assign a scope. See [Quickstart: Register and Scope Your Third-Party Agent in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&release=264.0.0&type=5 "Register your first third-party agent and limit what it can access in the Headless Toolkit App.")
- To create a scope before registering a third-party agent, see [Create a Scope in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_create_a_scope.htm&release=264.0.0&type=5 "A scope sets a base level of access for every object and field, and then applies exceptions to specific objects and fields. A scope can only reduce an agent's access, not increase it. An agent can't access objects or fields that its assigned user can't access, even if the scope sets exceptions for them.").