---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e580946d7e8af04cf570c37db6ebc17ef325a9ac77a146b88ee2b3475c8e0d1c
title: Adding a Scanner for Azure API Management
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/adding-azure-api-management-scanner.md
canonical_url: https://docs.mulesoft.com/exchange/adding-azure-api-management-scanner
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e34ba835a2da18fdc6514343d39fc45697b71f806d571184333b37b9db8cf8f1
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Adding a Scanner for Azure API Management

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync APIs from Azure API Management into Anypoint Exchange
and to discover and read policies from API configurations. Once imported, you can apply governance
rulesets and publish them to your developer portal.

The scanner discovers policies attached to supported Azure API Management API and operation
configurations and shows discovered policies in the enhanced MuleSoft experience as policies applied
per imported API.

## Before You Begin

Before adding the scanner, verify that you have these prerequisites:

For discovering and importing APIs:

- Exchange Administrator permission

- Tenant ID

- Client ID

- Client Secret

- Subscription ID

- Resource Group

- Service Name

Additional requirements for discovering and reading policies:

- API Management Service Reader role permission, scoped to the API Management resource or resource
  group

- OAuth scope: `[https://management.azure.com/.default](https://management.azure.com/.default)`

## Add a Scanner for Azure API Management

1.  Verify that you are in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and local time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: <strong>Auto-resolve</strong> or <strong>Ask to review</strong>.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Microsoft</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>Azure API Management</strong>.</p></td></tr><tr><td><p><strong>Service Type</strong></p></td><td><p><strong>REST APIs</strong> selected by default.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p><strong>OAuth</strong> selected by default.</p></td></tr><tr><td><p><strong>Tenant ID</strong></p></td><td><p>Enter the tenant ID.</p></td></tr><tr><td><p><strong>Client ID</strong></p></td><td><p>Enter the client ID.</p></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><p>Enter the client secret.</p></td></tr><tr><td><p><strong>Subscription ID</strong></p></td><td><p>Enter the subscription ID.</p></td></tr><tr><td><p><strong>Resource Group</strong></p></td><td><p>Enter the resource group.</p></td></tr><tr><td><p><strong>Service Name</strong></p></td><td><p>Enter the service name.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## See Also

- [Microsoft scanners](https://docs.mulesoft.com/exchange/microsoft-scanners)

- [Discovering and Cataloging External Assets with Scanners](https://docs.mulesoft.com/exchange/discovering-and-importing-external-agents)

- [Managing Scanners](https://docs.mulesoft.com/exchange/managing-scanners)
