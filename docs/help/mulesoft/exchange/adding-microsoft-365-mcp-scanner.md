---
product: Exchange
---

# Adding a Scanner for Microsoft 365 MCP Server

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync MCP servers from the Microsoft 365 Copilot catalog into
Exchange. Then you can govern the MCP servers and consume them in other applications.

The scanner reads metadata only. It does not call the discovered MCP servers or run their tools.

> [!NOTE] The Microsoft 365 MCP scanner is in Preview, and it counts toward the service capacity
> limit of 20,000 services. The **Scanners** page shows the capacity your organization has used.

## Before You Begin

Before you add the scanner, make sure you have these accounts, permissions, and values so the
scanner can access and list MCP servers:

- Prerequisites:

  - A Microsoft tenant in the global (public) Microsoft cloud. US Government L4, US Government L5
    (including DoD), and China clouds aren’t supported.

  - A Microsoft Agent 365 license for the tenant. Without the license, the scanner can’t read the
    catalog.

  - A Microsoft Entra app registration to generate the necessary credentials. The scanner supports
    client-credentials OAuth only.

  - Exchange Administrator permission

- Required configuration values:

  - Tenant ID (Directory ID)

  - Client ID (Application ID)

  - Client secret

- Required permissions:

  Admin consent for the `CopilotPackages.Read.All` Microsoft Graph application permission. This
  permission is read-only. Do not grant `CopilotPackages.ReadWrite.All`.

## Configure Microsoft Entra ID

To configure Microsoft Entra ID before you add a scanner, review these high-level steps. For
details, see the [Microsoft Entra documentation](https://learn.microsoft.com/en-us/entra/).

1.  Create an app registration:

    1.  In the [Microsoft Entra admin center](https://entra.microsoft.com/), click **App
        registrations**, and then register a new single-tenant application. You don’t need a
        redirect URI.

    2.  Create a client secret and copy the **Value**, not the **Secret ID**.

    3.  Record the tenant ID, client ID, and client secret. You need these values when you add the
        scanner in Exchange.

2.  Add the Microsoft Graph permission:

    1.  From the app registration, click **API permissions**, and then click **Add a permission**.

    2.  Click **Microsoft Graph**, and then click **Application permissions**.

    3.  Search for `CopilotPackages.Read.All`, select it, and click **Add permissions**.

    4.  Grant admin consent, which is required for Microsoft Graph application permissions:

        1.  If you have permission to grant tenant-wide consent, click **Grant admin consent for
            _<tenant\_name>_** and confirm.

        2.  If you don’t have permission, ask your Microsoft Entra administrator to grant consent.

    5.  Before you continue, verify that the status of the permission is **Granted for
        _<tenant\_name>_**.

## Add a Scanner for Microsoft 365 MCP Server

1.  Verify that you’re in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Click **Add Scanner**.

4.  Enter a name for the scanner. Optionally, enter a description.

5.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: <strong>Auto-resolve</strong> or <strong>Ask to review</strong>.</p></td></tr></tbody></table>

6.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Microsoft</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>Microsoft 365 MCP</strong>.</p></td></tr><tr><td><p><strong>Service Type</strong></p></td><td><p><strong>MCPs</strong> is set automatically.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p><strong>OAuth</strong> is set automatically.</p></td></tr><tr><td><p><strong>Tenant ID</strong></p></td><td><p>Enter the tenant ID.</p></td></tr><tr><td><p><strong>Client ID</strong></p></td><td><p>Enter the client ID.</p></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><p>Enter the client secret.</p></td></tr></tbody></table>

7.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

8.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

9.  Click **Add Scanner**.

## Information the Scanner Imports

The scanner discovers MCP servers in the Microsoft 365 Copilot catalog of your tenant. The catalog
lists all servers available to the tenant, not only the servers that are deployed.

The scanner creates one asset for each MCP server in a catalog package. If a package contains more
than one MCP server, the scanner creates an asset for each server.

For each MCP server it discovers, the scanner imports this information when the information is
available:

- Name

- Description

- Endpoint URL

- Transport

- Up to 500 tools and their schemas

- Publisher

- Version

- Authorization type

- Availability

- Deployment status

- Blocked status

- Last modified date of the catalog package

The scanner never imports vault references or credentials. The scanner imports only endpoints that
use HTTPS on the default port and a public host name, without embedded credentials or
credential-like query parameters. It doesn’t import servers with any other kind of endpoint.

## Server Types the Scanner Discovers

By default, the scanner discovers first-party (such as the Work IQ servers) and sideloaded (custom)
MCP servers. The number of servers discovered depends on your tenant’s catalog and scanner settings.

Optionally, you can change the scanner behavior through the API by using these settings. Editing the
scanner in Exchange keeps the values you set through the API.

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Setting</strong></th><th><strong>Description</strong></th></tr></thead><tbody><tr><td><p><code>packageTypes</code></p></td><td><p>Server types to discover, separated by commas: <code>firstParty</code>, <code>thirdParty</code>, <code>sideloaded</code>, or <code>all</code>. Matching isn’t case-sensitive. The default is <code>firstParty,sideloaded</code>.</p></td></tr><tr><td><p><code>transport</code></p></td><td><p>Transport to use for the imported servers: <code>streamableHttp</code> (default) or <code>sse</code>.</p></td></tr><tr><td><p><code>serverIds</code></p></td><td><p>Restricts discovery to specific catalog package IDs, separated by commas (for example, <code>T_abc</code>). Leave blank to discover every package that matches <code>packageTypes</code>.</p></td></tr></tbody></table>

> [!NOTE] If you also use the Copilot Studio MCP scanner for the same tenant, this scanner owns the
> Agent 365 gateway servers while it has an active configuration that includes `firstParty` servers
> and has no `serverIds` filter. For details, see
> [Microsoft 365 Gateway MCP Servers](adding-microsoft-copilot-studio-mcp-scanner#gateway-mcp-servers).

## Rescanning Behavior

- A complete scan removes servers that no longer appear in the catalog.

- If the scanner reaches the configured asset limit (20,000 by default) or 500 pages, or can’t read
  a package or element, the scan is partial. A partial scan does not remove any servers.

- If you narrow `packageTypes` or `serverIds` for an existing scanner, the next complete scan
  removes the excluded servers.

- If Microsoft Graph throttles requests, the scanner honors the `Retry-After` value and retries
  transient errors.

## Troubleshooting

If **Test Connection** returns an error, verify that:

- The tenant has a Microsoft Agent 365 license.

- An admin granted consent for the `CopilotPackages.Read.All` permission.

## See Also

- [Microsoft scanners](microsoft-scanners)

- [MCP scanners](mcp-scanners)

- [Discovering and Cataloging External Assets with Scanners](discovering-and-importing-external-agents)

- [Managing Scanners](managing-scanners)
