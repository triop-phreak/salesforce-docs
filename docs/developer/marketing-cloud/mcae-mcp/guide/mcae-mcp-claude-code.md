---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93fb4a438de27504869dbbc1f336b9fe23aec3df3d8e83af4b51ec52de882f11
title: Connect Claude Code to the Account Engagement MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mcae-mcp/guide/mcae-mcp-claude-code.md
canonical_url: https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-claude-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2156c5031216ae5d878e4411245946369743d80af4039f430df1eaadfb679509
---
# Connect Claude Code to the Account Engagement MCP Server

Connect Claude Code to the Marketing Cloud Account Engagement Model Context Protocol (MCP) server to query and update Account Engagement data in natural language. Each tool runs with your Salesforce user's Account Engagement permissions in the business unit that you specify.

Salesforce hosts the MCP server. There's no server software to install and nothing to turn on in Account Engagement. A Salesforce admin completes steps 1 and 2. Each user completes steps 3 and 4 on their own computer.

For supported tools and API mappings, see the [Tool Reference](https://developer.salesforce.com/docs/marketing/mcae-mcp/references). For permissions, see [Configure Permissions](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-setup.md#configure-permissions). For limits, see [Limitations](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-considerations.md).

## Before You Begin

Confirm that you have these prerequisites.

- An Account Engagement edition with API access.
- A Salesforce user mapped to an Account Engagement user with API access to the business unit.
- The Account Engagement role permissions for the tools that you plan to use.
- Claude Code version 2.1.333 or later installed on your computer. To check your version, run `claude --version`.
- A Salesforce admin with permission to manage external client apps.

The MCP server doesn't grant additional permissions. For example, listing prospect custom fields requires permission to configure fields. See [Configure Permissions](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-setup.md#configure-permissions).

This procedure covers Claude Code. The connection requires Streamable HTTP transport, OAuth authorization code flow with proof key for code exchange (PKCE), and custom request headers on every request.

## Step 1: Find Your Business Unit ID

Find the ID of the Account Engagement business unit that you want to connect.

1. From Setup, in the Quick Find box, enter `Account Engagement`, and then select **Business Unit Setup**.
2. Find the row for the business unit that you want to use.
3. Copy the **Business Unit ID**. The ID is 18 characters long and starts with `0Uv`. Don't use the Salesforce org ID.

Claude Code sends this ID in the `Pardot-Business-Unit-Id` header on every request, even if your org has only one business unit. The ID is also available in Marketing Setup under **Pardot Account Setup**.

## Step 2: Create an External Client App

Create an external client app (ECA) for the Account Engagement MCP server. The app uses Salesforce OAuth 2.0 with PKCE and doesn't require a client secret.

Multiple users can share an ECA configured for this connection. Each user authenticates separately, and the server applies that user's permissions. Other MCP clients can share the app if they're configured with the required scopes and security settings. Sharing an app doesn't establish support for another client.

**note:** Create a separate app to use with the MCP server. Don't reuse an app configured for Agentforce Actions for Account Engagement, the Account Engagement API quickstart, or a Salesforce-hosted MCP server. Those configurations use different authentication settings.

### Create the App

Enter the basic app information in Salesforce.

1. From Setup, in the Quick Find box, enter `External Client App`, and then select **External Client App Manager**.
2. Select **New External Client App**.
3. Under **Basic Information**, enter an **External Client App Name**, such as `Account Engagement MCP for Claude`.
4. Accept the default **API Name** or enter your own.
5. Enter your admin email address in **Contact Email**.
6. Set **Distribution State** to **Local**.

### Enable OAuth

Configure the callback URL and scopes that Claude Code uses to authenticate.

1. Expand **API (Enable OAuth Settings)**, and then select **Enable OAuth**.
2. In **Callback URL**, enter `http://localhost:8080/callback`. The port must match the `--callback-port` value in the command to add the MCP server.
3. Under **OAuth Scopes**, add **Manage Pardot services (pardot_api)**.
4. Add **Perform requests at any time (refresh_token, offline_access)**.

The required scope names are `pardot_api`, `refresh_token`, and `offline_access`.

### Configure Security Settings

Under **Security**, configure the app for a client that doesn't use a client secret.

1. Make sure that **Require Proof Key for Code Exchange (PKCE) extension for Supported Authorization Flows** is selected. This setting is selected by default.
2. Deselect **Require secret for Web Server Flow**.
3. Deselect **Require secret for Refresh Token Flow**.
4. Deselect **Issue JSON Web Token (JWT)-based access tokens for named users**.

**important:** Leave JWT-based access tokens disabled. Account Engagement rejects JWT-based access tokens with error code `184`. Don't copy the JWT setting from the setup instructions for a Salesforce-hosted MCP server.

### Save the App and Review Policies

Set the user authorization policy and review the refresh-token configuration.

1. Select **Create**.
2. On the **Policies** tab, under **OAuth Policies**, set **Permitted Users** to **All users can self-authorize**.
3. If you use **Admin approved users are pre-authorized** instead, assign the app to each user's profile or permission set.
4. Confirm that **Enable Refresh Token Rotation** and **Limit Idle Refresh Token TTL (30 days)** are turned on.

Each token refresh returns a new refresh token and invalidates the previous one. A refresh token that goes unused for 30 days stops working. Claude Code manages the tokens automatically. See [Manage Authentication](#manage-authentication).

Refresh token rotation, the 30-day idle refresh token limit, and the PKCE requirement are turned on by default. To turn them off, contact Salesforce Customer Support.

### Copy the Consumer Key

Give users the app's Consumer Key so that they can configure Claude Code.

1. On the **Settings** tab, expand **OAuth Settings**, and then select **Consumer Key and Secret**.
2. If prompted, verify your identity.
3. Copy the **Consumer Key** and share it with the users who need the connection. Don't share the **Consumer Secret**; Claude Code doesn't need it.

A new app can take 10 to 15 minutes to become ready. Some settings lock when the Consumer Key is created. If a required setting is locked, create a new app with the required configuration.

## Step 3: Add the MCP Server to Claude Code

The Account Engagement MCP server has separate production and sandbox endpoints.

- Production: `https://mcp.pardot.com/mcp`
- Sandbox: `https://mcp.demo.pardot.com/mcp`

For production, run this command in a terminal after replacing the placeholders.

```
claude mcp add --transport http --scope user mcae https://mcp.pardot.com/mcp --client-id <CONSUMER_KEY> --callback-port 8080 -H "Pardot-Business-Unit-Id: <BUSINESS_UNIT_ID>"
```

- Replace `<CONSUMER_KEY>` with the Consumer Key from step 2.
- Replace `<BUSINESS_UNIT_ID>` with the business unit ID from step 1.

The command names the connection `mcae`. Keep the server name and endpoint before `-H`. Otherwise, the command fails with `missing required argument 'name'`.

To connect to a sandbox, complete steps 1 and 2 in your sandbox org exactly as you would for production. Then run this command, which uses the sandbox endpoint.

```
claude mcp add --transport http --scope user mcae-mcp-sandbox https://mcp.demo.pardot.com/mcp --client-id <CONSUMER_KEY> --callback-port 8080 -H "Pardot-Business-Unit-Id: <BUSINESS_UNIT_ID>"
```

The command names the connection `mcae-mcp-sandbox`. You can use any name that's unique among the MCP servers configured in Claude Code. In the remaining steps, use your sandbox connection name instead of `mcae`.

To check the configuration, run this command.

```
claude mcp list
```

The `mcae` connection appears as needing authentication.

## Step 4: Authenticate and Verify the Connection

Authenticate with your Salesforce user, and then test a read operation.

1. Start Claude Code and run `/mcp`.
2. Select `mcae`, and then select **Authenticate**.
3. In the browser window that opens, log in to Salesforce with the user who has access to the business unit.
4. On the consent page, select **Allow**.
5. Verify that the browser shows a page at `localhost:8080` reporting successful authentication. Claude Code shows `Authentication successful. Connected to mcae.`
6. Ask Claude Code to `List five prospects created this week` or `List campaigns created this year`.

Claude Code invokes an MCP tool and returns the results that your Account Engagement user can access. A successful query can return no matching records. If the tool returns an error, see [Troubleshoot the Connection](#troubleshoot-the-connection).

## Manage Authentication

Salesforce issues an access token and a refresh token when you authenticate. Claude Code stores the tokens.

When the access token expires, Claude Code refreshes it automatically and retries the request. Each refresh replaces the refresh token, and Claude Code stores the replacement.

If automatic refresh fails, Claude Code shows a notice. Run `/mcp`, select `mcae`, and then select **Re-authenticate**. A revoked refresh token or 30 days of refresh-token inactivity requires reauthentication.

## Revoke Access or Remove the Connection

Use Salesforce to revoke authorization. To remove the server configuration from Claude Code, use the removal command.

- As an admin, from Setup, in the Quick Find box, enter `Connected Apps OAuth Usage`, and then select **Connected Apps OAuth Usage**. Select the app and revoke the user's access.
- As a user, revoke the app's access from your personal settings.

To remove the connection from Claude Code, run this command.

```
claude mcp remove mcae
```

## Troubleshoot the Connection

Use these checks for setup, authentication, and connection errors. For errors from individual tools, see [Error Handling](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-troubleshooting.md#error-handling).

| Symptom                                                                       | Cause                                                                                        | Resolution                                                                                                                                                                      |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Token request fails immediately after app creation                            | The app is still propagating.                                                                | Wait 10 to 15 minutes after app creation, and then try again.                                                                                                                   |
| Consent is blocked, or the client reports `user not approved`                 | The app requires admin approval, or IP restrictions block access.                            | Assign the app to the user's profile or permission set, or use the self-authorization policy. Check IP restrictions.                                                            |
| Redirect URI mismatch                                                         | The callback URL doesn't match the callback port in the Claude Code configuration.           | Use `http://localhost:8080/callback` with `--callback-port 8080`.                                                                                                               |
| Error code `184` or HTTP `401` with `invalid_token`                           | The access token expired, was revoked, or is JWT-based.                                      | If automatic refresh fails, run `/mcp` and reauthenticate. If the error persists, check that JWT-based access tokens are disabled. If that setting is locked, create a new app. |
| Error code `181` or `Missing Authorization or Pardot-Business-Unit-Id header` | The client didn't send the business unit ID header.                                          | Remove the connection with `claude mcp remove mcae`, and then [add it again](#step-3-add-the-mcp-server-to-claude-code).                                                        |
| Error code `182`                                                              | The business unit ID isn't valid.                                                            | Use the 18-character ID that starts with `0Uv`, not the Salesforce org ID.                                                                                                      |
| HTTP `401` with Account Engagement error code `49`                            | The user isn't valid for the specified business unit.                                        | Check the business unit ID and the user's Account Engagement access. Reauthenticating doesn't resolve this access issue.                                                        |
| Refresh fails with `invalid_grant`                                            | The refresh token was already used or went unused for 30 days.                               | Run `/mcp`, select `mcae`, and then select **Re-authenticate**.                                                                                                                 |
| Claude Code skips OAuth authentication                                        | The server configuration includes an `Authorization` header.                                 | Remove the connection and add it again without an `Authorization` header. Then authenticate from `/mcp`.                                                                        |
| Transport HTTP `403`                                                          | The client sent a browser `Origin` header, which the server rejects.                         | Use the Claude Code connection configured in [Add the MCP Server to Claude Code](#step-3-add-the-mcp-server-to-claude-code).                                                    |
| Transport HTTP `421`                                                          | The request used a host name that the server doesn't accept.                                 | Use the documented MCP endpoint, not an IP address or a different host name.                                                                                                    |
| Tool error with HTTP `404`                                                    | The record doesn't exist, or the user's Account Engagement role lacks a required permission. | Check the record ID and the tool's required permissions. Account Engagement can return HTTP `404`, rather than `403`, for missing permissions.                                  |

## Next Steps

- See [Use the MCP Server](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-use.md) for example prompts.
- See the [Tool Reference](https://developer.salesforce.com/docs/marketing/mcae-mcp/references) for a description of each tool and the Account Engagement API v5 endpoint that it calls.
- See [Limitations](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-considerations.md) for query cutoffs, import and export limits, and client restrictions.
- See [Troubleshoot the MCP Server](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-troubleshooting.md) for data-operation errors and recovery guidance.

---

_Any third-party AI assistant or LLM that you choose to install and configure with MCP (such as Anthropic’s Claude or Google’s Gemini) is provided directly by that third party, may be subject to applicable terms by that third party, and is not provided, supported, or warranted by Salesforce._
