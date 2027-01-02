---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7f546742f992c08d435ae8417c5ba9c5b14d4624679431ab47d03c5937a6f079
title: Adding a Scanner for Salesforce Agentforce Agents
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/adding-agentforce-scanner.md
canonical_url: https://docs.mulesoft.com/exchange/adding-agentforce-scanner
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8c3f95b1e9d42c9fff7951f7aaf6bfc2b73612774419faf6c3ce2509ec924e33
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Adding a Scanner for Salesforce Agentforce Agents

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync agents from Salesforce Agentforce into Anypoint
Exchange. Once imported, you can apply governance rulesets and publish them to your developer
portal.

## Before You Begin

Before adding the scanner, verify that you have these prerequisites:

- [Enable the connection to a Salesforce organization](https://docs.mulesoft.com/access-management/managing-connected-salesforce-orgs#enable-disable-connection)
  that has an established tenant relationship with your Anypoint Platform organization.

- [Enable Agentforce in Anypoint Platform](https://docs.mulesoft.com/access-management/enabling-generative-ai#enable-einstein-anypoint)

  Accept the terms and conditions and set a default organization for Agentforce.

- **Exchange Administrator** permission

## Add a Scanner for Salesforce Agentforce

1.  Verify that you are in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and local time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: <strong>Auto-resolve</strong> or <strong>Ask to review</strong>.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Salesforce</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>Salesforce Agentforce</strong>.</p></td></tr><tr><td><p><strong>Service Type</strong></p></td><td><p><strong>Agents</strong> selected by default.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p><strong>Salesforce Connection</strong> selected by default.</p></td></tr><tr><td><p><strong>Salesforce Connection</strong></p></td><td><p>Select the Salesforce connection.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## See Also

- [Discovering and Cataloging External Services with Scanners](https://docs.mulesoft.com/exchange/discovering-and-importing-external-agents)

- [Managing Scanners In Exchange](https://docs.mulesoft.com/exchange/managing-scanners)
