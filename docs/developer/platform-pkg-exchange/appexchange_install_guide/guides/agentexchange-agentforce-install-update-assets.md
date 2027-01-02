---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c932adaba1b233f8dcd68d914d3de6f403a53030c8d6b1a74aedcabfbdd936f2
title: Install and Update Agent Assets from AgentExchange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/appexchange_install_guide/guides/agentexchange-agentforce-install-update-assets.md
canonical_url: https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-install-update-assets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df4c94be5d7e13c61357dac45561e5f0ce155dda33c3632d769b5a3e37e29631
products:
  - AppExchange
---

# Install and Update Agent Assets from AgentExchange

Install apps that contain Agentforce assets, track installation progress, request installation if you can't install, and update installed apps.

Apps on AgentExchange contain the subagents, actions, MCP server tools, or MCP servers that extend what your agents can do. Install an app to add its assets to your org, then add them to an agent in Agentforce Builder. Update an installed app to get its latest version.

## Install an App

1.  From the App Launcher, find and select **Agentforce Studio**.

2.  Open your agent in Agentforce Builder.

3.  From Explorer, go to **Subagents**, and then click **Add from Asset Library**.

4.  Browse AgentExchange, and then select a subagent card to view its details.

5.  On the asset details page, confirm the publisher, version, and pricing. To see what else the app contains, click **View App Details**.

6.  Click **Install App for All Users**. For a paid app, the button reads **Get It Now**.

    A progress strip tracks the install's status in the background so you can keep working on your agent. If you install several apps at once, each one is tracked separately. A notification confirms when installation finishes and lets you know that the app's assets are ready to use.

    When several apps are installing, the strip shows one app and **+[n] more**. To see the install progress of every app, select **Expand**. To hide the list, select **Collapse**.

    **note:** For a free AgentExchange app in a non-production org, if you don't have the Download AgentExchange Packages permission and Package Install Requests is turned on, enter a reason in **Business Justification**, and then click **Send Request**. If Package Install Requests isn't turned on, users who can't install an app don't see **Send Request**. For an app that isn't installed, they see **I'm Interested** instead.

7.  When installation finishes, click **Go to Library** to find related subagents and actions in the Asset Library. Then select the asset that you want to add to your agent.

If another user in your org is already installing the app, you see a message that the installation is in progress, and you get a notification when it finishes.

## Fix a Failed Installation

If an installation fails, a message prompts you to try again, or to contact your admin if the problem continues. The progress strip also indicates that the installation failed.

## Request an Installation

If you don't have permission to install the app, the page tells you that you can't install it and directs you to ask your admin to install it.

1. In **Add a message for your admin**, enter a message.
2. Select **Send Request**. A confirmation message, **Request sent to your admin**, appears.

## Update an Installed App

1.  From the Asset Library, open the installed app's details page.

2.  When an update is available, the page prompts you to update the app and lets you compare your installed version with the latest version.

3.  Select **Update Package**.

4.  In the window that opens, review the message. Updating a package can add, change, or replace Agentforce assets in the app. If you built an agent using assets from the previous version, the update can affect its functionality. Review your agents before you continue.

5.  Click **Update Package** and monitor the update in the installation progress area.

## Other Ways to Install

You can also install apps associated with actions, MCP server tools, and MCP servers. The entry point and asset details heading depend on the asset type.

| Asset Type      | Entry Point                                                                                                                                                                                        | Heading on the Asset Details Page             |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| Subagent        | Setup or App Launcher > Agentforce Studio > Agents > your agent > Explorer > Subagents > + icon > Add from Asset Library > Browse AgentExchange. Select a subagent to open its details page.       | Install this app to use this subagent         |
| Action          | Setup or App Launcher > Agentforce Studio > Agents > your agent > Explorer > Actions > + icon > Add from Asset Library > Browse AgentExchange. Select an action to open its details page.          | Install this app to use this action           |
| MCP server tool | Setup or App Launcher > Agentforce Studio > Agents > your agent > Explorer > Actions > + icon > Add from Asset Library > Browse AgentExchange. Select an MCP server tool to open its details page. | Install this app to use this MCP server tool. |
| MCP server      | Setup > Agentforce Registry > Registered MCP Servers > New+ > Add from AgentExchange. Select an MCP server to open its details page.                                                               | Install this app to use this MCP server       |
