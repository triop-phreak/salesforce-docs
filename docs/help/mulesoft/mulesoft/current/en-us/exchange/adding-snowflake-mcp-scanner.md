---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9000e6ef05d5b427615761cad19cb665988e58ec0115cc19eced330a3a10a7dd
title: Adding a Scanner for Snowflake MCP Server
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/adding-snowflake-mcp-scanner.md
canonical_url: https://docs.mulesoft.com/exchange/adding-snowflake-mcp-scanner
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 103ab12e92e1623121cdac25f876463e37b605d887e0279cc30f9b842a8ecf94
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Adding a Scanner for Snowflake MCP Server

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync MCP servers from Snowflake MCP Server into Exchange.
Then you can govern the servers and consume them in other applications.

## Before You Begin

Before adding the scanner, verify that you have these prerequisites:

- Exchange Administrator permission

- Snowflake ACCOUNTADMIN role permission

- Snowflake Enterprise edition account with MCP servers enabled

- Snowflake account URL

- Snowflake programmatic access token (PAT)

## Add a Scanner for Snowflake MCP

1.  Verify that you are in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: <strong>Auto-resolve</strong> or <strong>Ask to review</strong>.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Snowflake</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>Snowflake MCP Server</strong>.</p></td></tr><tr><td><p><strong>Service Type</strong></p></td><td><p>Select <strong>MCPs</strong>.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p><strong>Service Account</strong> selected by default.</p></td></tr><tr><td><p><strong>Account URL</strong></p></td><td><p>Enter the Snowflake account URL.</p></td></tr><tr><td><p><strong>Programmatic Access Token</strong></p></td><td><p>Enter the programmatic access token.</p></td></tr><tr><td><p><strong>Database Filter</strong></p></td><td><p>To filter by database, enter the database name, or a comma-separated list of database names.</p></td></tr><tr><td><p><strong>Schema Filter</strong></p></td><td><p>To filter by schema, enter the schema name, or a comma-separated list of schema names.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## See Also

- [Snowflake Platform Scanners](https://docs.mulesoft.com/exchange/snowflake-scanners)

- [Discovering and Cataloging External Services with Scanners](https://docs.mulesoft.com/exchange/discovering-and-importing-external-agents)

- [MCP Scanners](https://docs.mulesoft.com/exchange/mcp-scanners)

- [Managing Scanners In Exchange](https://docs.mulesoft.com/exchange/managing-scanners)
