---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ebbc3d2d8c1a54fc5e67b78853df9be5a92db9bf096548214e5326128476b514
title: Adding a Scanner for Microsoft 365 Copilot
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/adding-microsoft-365-copilot-scanner.md
canonical_url: https://docs.mulesoft.com/exchange/adding-microsoft-365-copilot-scanner
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e6b866fdc4914185f5f362e94ccf0a5a5beb4c0152c1e5ec25cb7e76c0cdd941
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Adding a Scanner for Microsoft 365 Copilot

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync Microsoft 365 Copilot agents into Exchange. Then you can
govern the agents and consume them in other applications.

The scanner discovers declarative agents and custom engine agents in Microsoft 365 Copilot. The
scanner reads agent metadata from the Microsoft Graph Package Management API. It does not change
your agents.

> [!NOTE] The scanner counts toward the service capacity limit of 20,000 services. The **Scanners**
> page shows the capacity your organization has used.

## Before You Begin

Before you add the scanner, make sure you have these accounts, permissions, and values so the
scanner can access and list agents:

- Prerequisites:

  - A Microsoft tenant with a Microsoft Agent 365 license. Without the license, the scanner cannot
    read agents.

  - A Microsoft Entra app registration to generate the necessary credentials. The scanner supports
    client-credentials OAuth only.

- Required configuration values:

  - Tenant ID (Directory ID)

  - Client ID (Application ID)

  - Client secret

- Required permissions:

  Admin consent for the `CopilotPackages.Read.All` Microsoft Graph application permission.

## Configure Microsoft Entra ID

To configure Microsoft Entra ID before you add a scanner, review these high-level steps. For
details, see the [Microsoft Entra documentation](https://learn.microsoft.com/en-us/entra/).

1.  Create an app registration:

    1.  In the [Microsoft Entra admin center](https://entra.microsoft.com/), click **App
        registrations**, and then register a new application.

    2.  Create a client secret and copy the value.

    3.  Record the tenant ID, client ID, and client secret. You need these values when you add the
        scanner in Exchange.

2.  Add the Microsoft Graph permission:

    1.  From the app registration, click **API permissions**, and then click **Add a permission**.

    2.  Click **Microsoft Graph**, and then click **Application permissions**.

    3.  Search for `CopilotPackages.Read.All`, select it, and click **Add permissions**.

    4.  Grant admin consent, which is required for Microsoft Graph application permissions:

        1.  If you have permission to grant tenant-wide consent, click **Grant admin consent for
            _<tenant\_name>_** and confirm.

        2.  If you do not have permission, ask your Microsoft Entra administrator to grant consent.

    5.  Before you continue, verify that the status of the permission is **Granted for
        _<tenant\_name>_**.

## Add a Scanner for Microsoft 365 Copilot

1.  Verify that you are in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner. Optionally, enter a description.

4.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: <strong>Ask to review</strong> or <strong>Auto-resolve</strong>.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Microsoft</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>Microsoft 365 Copilot</strong>.</p></td></tr><tr><td><p><strong>Service Type</strong></p></td><td><p><strong>Agents</strong> is set automatically.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p><strong>OAuth</strong> is set automatically.</p></td></tr><tr><td><p><strong>Tenant ID</strong></p></td><td><p>Enter the tenant ID.</p></td></tr><tr><td><p><strong>Client ID</strong></p></td><td><p>Enter the client ID.</p></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><p>Enter the client secret.</p></td></tr></tbody></table>

6.  Click **Test connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## Information the Scanner Imports

For each agent it discovers, the scanner imports this information when it’s available:

- Name

- Description

- Publisher

- Version

- Package type

- Availability

- Deployment status

- Blocked status

- Owner ID, creation date, and last modified date of the catalog package

For declarative agents, the scanner also imports the agent instructions, truncated to 2,000
characters. For custom engine agents, the scanner imports the foundation model if the agent manifest
identifies one.

The owner and dates describe the catalog package, not the agent. The scanner doesn’t import
supported host products. Declarative agents use the managed models in Microsoft 365 Copilot, so the
scanner doesn’t import a foundation model for them.

## Troubleshooting

If **Test connection** returns an error, verify that:

- The tenant has a Microsoft Agent 365 license.

- An admin granted consent for the `CopilotPackages.Read.All` permission.

## See Also

- [Microsoft scanners](https://docs.mulesoft.com/exchange/microsoft-scanners)

- [Adding a scanner for Microsoft Azure Copilot](https://docs.mulesoft.com/exchange/adding-microsoft-copilot-scanner)

- [Discovering and Cataloging External Assets with Scanners](https://docs.mulesoft.com/exchange/discovering-and-importing-external-agents)

- [Managing Scanners](https://docs.mulesoft.com/exchange/managing-scanners)
