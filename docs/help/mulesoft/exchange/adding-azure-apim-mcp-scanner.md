---
product: Exchange
---

# Adding a Scanner for Azure API Management MCP Server

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync MCPs from Azure API Management into Anypoint Exchange.
Once imported, you can apply governance rulesets and publish them to your developer portal.

## Before You Begin

Before adding the scanner, verify that you have these prerequisites:

- **Exchange Administrator** permission

- API Management Service Reader Role permission

- Tenant ID

- Client ID

- Client Secret

- Subscription ID

- Resource Group

- Service Name

## Add a Scanner for Azure API Management MCP Server

1.  Verify that you are in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and local time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: <strong>Auto-resolve</strong> or <strong>Ask to review</strong>.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Microsoft</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>Azure API Management</strong>.</p></td></tr><tr><td><p><strong>Service Type</strong></p></td><td><p><strong>MCPs</strong> selected by default.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p><strong>OAuth</strong> selected by default.</p></td></tr><tr><td><p><strong>Tenant ID</strong></p></td><td><p>Enter the tenant ID.</p></td></tr><tr><td><p><strong>Client ID</strong></p></td><td><p>Enter the client ID.</p></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><p>Enter the client secret.</p></td></tr><tr><td><p><strong>Subscription ID</strong></p></td><td><p>Enter the subscription ID.</p></td></tr><tr><td><p><strong>Resource Group</strong></p></td><td><p>Enter the resource group.</p></td></tr><tr><td><p><strong>Service Name</strong></p></td><td><p>Enter the service name.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## See Also

- [Microsoft Platform Scanners](microsoft-scanners)

- [Discovering and Cataloging External Services with Scanners](discovering-and-importing-external-agents)

- [Managing Scanners In Exchange](managing-scanners)
