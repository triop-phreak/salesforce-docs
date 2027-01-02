---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7297c4ab39d748fb293110d8d09a9cd90f3a64afc87551ae46caa57acad39b66
title: Adding a Scanner for Databricks MCP Server
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/adding-databricks-mcp-scanner.md
canonical_url: https://docs.mulesoft.com/exchange/adding-databricks-mcp-scanner
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1021653e79c67815f5667523c2786d5ceb44b0a8a524b81e7e1216b09e1b43a8
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Adding a Scanner for Databricks MCP Server

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync MCPs from Databricks into Exchange. Then you can govern
the MCPs and consume them in other applications.

## Before You Begin

Before adding the scanner, verify that you have these prerequisites:

- **Exchange Administrator** permission

- Databricks Workspace access

- Workspace URL

- Databricks Client ID

- Databricks Client secret

- Service Principal requires CAN\_QUERY permission on each serving endpoint to enable full discovery
  and invocation.

  Use the Databricks Permissions API:

  ```json
  PATCH /api/2.0/permissions/serving-endpoints/{endpoint_id}
  {
    "access_control_list": [
      {
        "service_principal_name": "<clientId>",
        "permission_level": "CAN_QUERY"
      }
    ]
  }
  ```

  <table><colgroup><col> <col></colgroup><thead><tr><th>API Endpoint</th><th>Required Permission</th></tr></thead><tbody><tr><td><p>GET /api/2.0/serving-endpoints</p></td><td><p>CAN_VIEW or higher</p></td></tr><tr><td><p>GET /api/2.0/serving-endpoints/{name}</p></td><td><p>CAN_VIEW or higher</p></td></tr><tr><td><p>GET /api/2.0/serving-endpoints/{name}/openapi</p></td><td><p>CAN_VIEW or higher</p></td></tr><tr><td><p>POST /serving-endpoints/{name}/invocations</p></td><td><p>CAN_QUERY or higher</p></td></tr></tbody></table>

## Add a Scanner for Databricks MCP Server

1.  Verify that you are in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: <strong>Auto-resolve</strong> or <strong>Ask to review</strong>.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Databricks</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>Agent Bricks</strong>.</p></td></tr><tr><td><p><strong>Service Type</strong></p></td><td><p>Select <strong>MCPs</strong> selected by default.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p><strong>OAuth</strong> selected by default.</p></td></tr><tr><td><p><strong>Workspace URL</strong></p></td><td><p>Enter the workspace URL.</p></td></tr><tr><td><p><strong>Client ID</strong></p></td><td><p>Enter the client ID.</p></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><p>Enter the client secret.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## See Also

- [Agent Scanners](https://docs.mulesoft.com/exchange/agent-scanners)

- [Discovering and Cataloging External Services with Scanners](https://docs.mulesoft.com/exchange/discovering-and-importing-external-agents)

- [Managing Scanners In Exchange](https://docs.mulesoft.com/exchange/managing-scanners)
