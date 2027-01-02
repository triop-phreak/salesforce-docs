---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b676c535c80ac645c2e4fa01762ca2d5c10dd505a9aa0add2b9595e39852c3af
title: Set Up the MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mcae-mcp/guide/mcae-mcp-setup.md
canonical_url: https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a34d00da36e72a311138af46dea3d88dcdc2fabf2a19032179aa2bf3b6abb099
---
# Set Up the MCP Server

Salesforce hosts the MCP server, so there's nothing to install or turn on in Account Engagement. However, to allow users to connect to the MCP server, an admin must perform some one-time setup tasks.

## Prerequisites

To use the MCP server, make sure you meet these requirements:

- An Account Engagement edition that includes API access.
- A Salesforce user mapped to an Account Engagement user, with the Account Engagement permissions that each tool needs.
- API access for each user to the Account Engagement API v5 in the business unit.
- An external client app in your Salesforce org, configured for the MCP server, and the Business Unit ID. See [Create an External Client App](#create-an-external-client-app).
- An MCP client that supports the Streamable HTTP transport, OAuth sign-in with proof key for code exchange (PKCE), and custom request headers. Claude Code version 2.1.333 or later is the only client that meets these requirements.

## Create an External Client App

An external client app lets MCP users obtain an authentication token. The MCP uses the authentication token to work with Account Engagement as if the user were interacting with it directly.

1. From Setup, in the Quick Find box, enter `External Client App`, and then select **External Client App Manager**.
2. Click **New External Client App**.
3. Under Basic Information, configure the client app:

   1. For External Client App Name, enter a name, such as `Account Engagement MCP for Claude`.
   2. For API Name, enter a name or accept the default value.
   3. For Contact Email, enter the email address of an admin.
   4. For Distribution State, select **Local**.

4. Under API (Enable OAuth Settings), configure OAuth authentication:

   1. Select **Enable OAuth**.
   2. For **Callback URL**, enter `http://localhost:8080/callback`.
   3. Under OAuth Scopes, add **Manage Pardot services (pardot_api)** and **Perform requests at any time (refresh_token, offline_access)**.

5. Under Security, configure the security settings:

   1. Select **Require Proof Key for Code Exchange (PKCE) extension for Supported Authorization Flows**.
   2. Deselect **Require secret for Web Server Flow**.
   3. Deselect **Require secret for Refresh Token Flow**.
   4. Deselect **Issue JSON Web Token (JWT)-based access tokens for named users**.

6. Click **Create**.
7. On the Policies tab, under OAuth Policies, set Permitted Users to **All users can self-authorize**.
8. Save your changes.
9. On the Settings tab, copy the consumer key:

   1. Under OAuth Settings, click **Consumer Key and Secret**.
   2. If prompted, verify your identity.
   3. Copy the consumer key and share it with all users who will connect Claude Code to Account Engagement.

**important:** Never share the consumer secret. Users don't need to provide the consumer secret to authenticate.

## Configure Permissions

The MCP server doesn't have permissions of its own. Each tool call runs as the signed-in user and returns only data that the user can access in Account Engagement. Before users connect, make sure that each user is mapped to an Account Engagement user with API access in the business unit. Also, make sure each user has the Account Engagement permissions for the tools they use.

This table lists the Account Engagement permissions that each tool requires.

| Tool                                                                                   | Required Account Engagement Permissions                                                                                                                                                                                                                                                                                                                                                           |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `queryProspects`                                                                       | Prospects > Prospects > View. To see prospects that aren't assigned to them, users also need Prospects > Prospects > View prospects not assigned to self.                                                                                                                                                                                                                                         |
| `listProspectCustomFields`                                                             | Prospects > Prospects > Configure Fields                                                                                                                                                                                                                                                                                                                                                          |
| `queryVisitorActivities`                                                               | Prospects > Visitors > View                                                                                                                                                                                                                                                                                                                                                                       |
| `readCampaign`, `queryCampaigns`                                                       | Marketing > Other > Campaigns > View                                                                                                                                                                                                                                                                                                                                                              |
| `connectSalesforceCampaign`                                                            | Marketing > Other > Campaigns > Create/Edit                                                                                                                                                                                                                                                                                                                                                       |
| `importProspects`, `addImportBatch`, `submitImport`, `getImportStatus`, `cancelImport` | Prospects > Prospects > Import. Users can access only imports that they created, unless they have Admin > Imports > View.                                                                                                                                                                                                                                                                         |
| `createExport`                                                                         | At least one of these permissions: <ul><li>Prospects > Prospects > Export</li><li>Prospects > Opportunities > Export</li><li>Prospects > Visitors</li></ul> The user also needs the permissions for the exported object. For example, prospect exports require Prospects > Prospects > View and Prospects > Prospects > Export, and visitor activity exports require Prospects > Visitors > View. |
| `getExportStatus`, `cancelExport`, `downloadExportFile`                                | The same permissions as `createExport`. Users can access only exports that they created, unless they have Admin > Exports > View.                                                                                                                                                                                                                                                                 |

## Connect an MCP Client

After an admin sets up the external client app and sends the consumer key, you can connect your AI client to the MCP server. Claude Code version 2.1.333 or later is the only supported AI client. To check your version, run `claude --version`.

The MCP server has separate endpoints for production and sandbox orgs:

- Production: `https://mcp.pardot.com/mcp`
- Sandbox: `https://mcp.demo.pardot.com/mcp`

To connect to a sandbox, complete the steps in [Create an External Client App](#create-an-external-client-app) in your sandbox org, and then use the sandbox endpoint when you connect your client.

1. Find your Business Unit ID:

   1. Log in to Account Engagement.
   2. From Setup, in the Quick Find box, enter `Account Engagement`, and then select **Business Unit Setup**.
   3. Find the row for the business unit you want to use.
   4. Copy the Business Unit ID. The Business Unit ID is 18 characters long, starts with `0Uv`, and is different from the Salesforce org ID.

2. In a terminal, enter this command to connect Claude Code to the Account Engagement MCP server:

   ```
   claude mcp add --transport http --scope user mcae https://mcp.pardot.com/mcp --client-id <CONSUMER_KEY> --callback-port 8080 -H "Pardot-Business-Unit-Id: <BUSINESS_UNIT_ID>"
   ```

   In this command, replace `<CONSUMER_KEY>` with the key provided by your admin, and replace `<BUSINESS_UNIT_ID>` with your Business Unit ID.

   To connect to a sandbox org, use this command instead:

   ```
   claude mcp add --transport http --scope user mcae-mcp-sandbox https://mcp.demo.pardot.com/mcp --client-id <CONSUMER_KEY> --callback-port 8080 -H "Pardot-Business-Unit-Id: <BUSINESS_UNIT_ID>"
   ```

   This command names the connection `mcae-mcp-sandbox`. You can use any name that's unique among the MCP servers configured in Claude Code. In the next step, select your sandbox connection name instead of `mcae`.

3. Authenticate the MCP server connection in Claude Code:

   1. Enter `claude` to start Claude Code.
   2. In Claude Code, enter `/mcp`.
   3. Select `mcae`, and then select **Authenticate**.
   4. In the browser window that appears, log in using your Salesforce username and password.

---

_Any third-party AI assistant or LLM that you choose to install and configure with MCP (such as Anthropic’s Claude or Google’s Gemini) is provided directly by that third party, may be subject to applicable terms by that third party, and is not provided, supported, or warranted by Salesforce._
