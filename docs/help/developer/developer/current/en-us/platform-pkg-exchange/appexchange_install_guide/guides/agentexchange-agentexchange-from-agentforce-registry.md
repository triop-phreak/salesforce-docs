---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbba0ef47c53eb8f25f05a9bf34053de26510561e6b9facd7b8e2f4d0b0f8b16
title: Access AgentExchange from Agentforce Registry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/appexchange_install_guide/guides/agentexchange-agentexchange-from-agentforce-registry.md
canonical_url: https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentexchange-from-agentforce-registry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e777928767a29180a4ee070b0f9ef07dcc79cc5a6941ebff43d7219a7182026
products:
  - AppExchange
---

# Access AgentExchange from Agentforce Registry

Browse MCP servers published on AgentExchange, review their tools, and install the app that contains the server you want to use with your agents.

MCP servers securely connect your Agentforce agent to additional resources. An MCP server connects AI models to external tools and data, and it provides a set of MCP server tools that your agents can use. Partners publish MCP servers in apps on AgentExchange, and you browse them from Agentforce Registry.

## Find an MCP Server

1. From Setup, in the Quick Find box, enter Agentforce Registry, and then select **Agentforce Registry**.

2. Select **Registered MCP Servers**.

3. Click **New+** and browse AgentExchange.
   The MCP Servers Available on AgentExchange window shows a card for each MCP server that partners published.

4. In the search bar, enter a keyword. The page shows the number of results.

5. Select an MCP server card to view its details.

6. Review the **MCP Server Contents Summary** section.
   - Part of: The app that contains the server and its publisher.
   - Type: MCP Server, which connects AI models to external tools and data.
   - MCP Server Tools: The tools that the server provides.
7. To see everything in the app that contains the server, click **View App Details**.

## Install the App That Contains an MCP Server

The heading in the app details section shows what you can do, based on the app's status and your installation permissions.

- **Install this app to use this MCP server**: The app isn't installed. Click **Install App for All Users**. A progress strip tracks the installation. For a paid app, the button reads **Get It Now**.

- **This MCP server is part of an app you've installed**: The app is already installed in your org.

- **Update your app to an available version**: Compare your current app version to an available version. To update the package to an available version, click **Update Package**.

- **Request access to this MCP server**: You don't have permissions to install this app. Click **Send Request** to ask your admin to install it for you.
