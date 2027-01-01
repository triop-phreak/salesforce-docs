---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7044c401205bd0136009d55422c8d8d9f3c9890950ab1f28940df5d2ef952e7c
title: "Quickstart: Register and Scope Your Third-Party Agent in the Headless Toolkit App"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_register_third_party_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad59288709de1553c9e94e5d2001136e14b71059679ebd6682d339d20090b113
description: Register your first third-party agent and limit what it can access in the Headless Toolkit App.
products:
  - Salesforce Platform
release: "264"
---
# Quickstart: Register and Scope Your Third-Party Agent in the Headless Toolkit App

Register your first third-party agent and limit what it can access in the Headless Toolkit App.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

Before you begin, [prepare your org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents.").

**Recommended**: Review the planning table in [Plan Your Third-Party Agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_plan_agent.htm&release=264.0.0&type=5 "Before you register your third-party agent in the Headless Toolkit App, decide your agent's job, owner, and access.") first. It covers each choice you make in this quickstart, so you can register faster.

1. From **Secure**, select **Agent Identity**, and then select **Register an Agent**.
2. Enter an agent name.
    
    Name the agent for its job, such as `Deal Prep Assistant` or `Case Summary Assistant`. A job-based name tells admins and auditors what the agent is for, and it makes lists and logs faster to read.
3. Assign an accountable user for the agent under **Managed By**.
    
    Keep **Current User** or select the user who's accountable for the agent. Select a user who keeps the role long term, such as the team lead who owns the agent's job. Keep an owner on every agent so you can trace its activity back to a person.
4. Select where the agent runs.
    
    Use **On a provider's server** whenever possible. A provider's server is a backend server that can handle secrets, such as the client secret that proves the agent's identity. A local machine can't handle secrets, so select **On each user's local machine** only for desktop tools that can't run on a server.
5. Select how users sign in.
    
    Use **With Salesforce (OAuth)** for the quickest first agent. Use **With third-party identity provider (Enterprise-Managed Authorization)** if your company already manages access through an identity provider such as Okta.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)
    
    Note The **With third-party identity provider** option appears only after you connect to your identity provider. For details, see [Step 8: Gather Your Third-Party Sign-In Details](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5).
6. Assign a permission set.
    
    Select the permission set you created for this agent.
    
    1. **With third-party identity provider (Enterprise-Managed Authorization):** A permission set is required. Only users with this permission set can use the agent.
    2. **With Salesforce (OAuth):** A permission set is optional, but we recommend one. Without a permission set, any user in your org can authorize the agent themselves. Assign one to control who can use the agent.
7. Always assign a scope.
    
    Select one of the scopes in the list or **Create a new scope** instead of **Assign no scope**. A scope limits what the agent can access within the user's permissions, so a mistake or misuse stays contained. Without a scope, the agent can reach everything the assigned user can access.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_note.png)
    
    Note When you select **Create a new scope**, the Headless Toolkit App registers your agent before you create the scope. The agent has no scope until you finish the scope steps and assign it.
    
    1. After you select **Create a new scope**, in **Scope Name**, enter a name that describes what the scope allows. Optionally, add a description.
    2. Keep **Block most data access by default**, so the agent can reach only the objects you add next.
    3. Change the default settings if needed, and then select **Create and Apply**. You can edit the scope later.

You're ready when:

- The agent appears in **Agent Identity** with a named owner.
- A scope is assigned.
- You can show your team the agent's identity and scope.