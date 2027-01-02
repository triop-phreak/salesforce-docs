---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7fba04b9e3bc06a2d4eb93de351e4cf8e6b3c82eee74bfd4a3fbe9c79fcd99ad
title: Adding a Scanner for GoDaddy ANS
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/adding-godaddy-scanner.md
canonical_url: https://docs.mulesoft.com/exchange/adding-godaddy-scanner
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 68cdc39e0ca2040e650f577acb1c5fc015750786113f5398cabc4a047f6457b0
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Adding a Scanner for GoDaddy ANS

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync agents from GoDaddy ANS into Exchange. Then you can
govern the agents and consume them in other applications.

GoDaddy agents are verified by GoDaddy to be safe and secure.

## Before You Begin

Before adding the scanner, verify that you have these prerequisites:

- Exchange Administrator permission

- GoDaddy ANS API key

- GoDaddy ANS API secret

  You enter your GoDaddy ANS credentials when configuring the scanner in Exchange. For more
  information, see the GoDaddy ANS documentation.

## Add a Scanner for GoDaddy ANS

1.  Verify that you are in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select Auto-resolve.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Agent Provider</strong></p></td><td><p>Select <strong>GoDaddy ANS</strong>.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p>Select <strong>SSO Key</strong>.</p></td></tr><tr><td><p><strong>API Key</strong></p></td><td><p>Enter the API key.</p></td></tr><tr><td><p><strong>API Secret</strong></p></td><td><p>Enter the API secret.</p></td></tr><tr><td><p><strong>Environment</strong></p></td><td><p>Select an environment.</p></td></tr><tr><td><p><strong>Agent Display Name Filter</strong></p></td><td><p>Enter a name to partially match and include specific agents.</p></td></tr><tr><td><p><strong>Agent FQDN Filter</strong></p></td><td><p>Enter a fully qualified domain name (FQDN) for an exact match to include specific agents. For example, <code>agent.example.com</code>.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## See Also

- [GoDaddy scanners](https://docs.mulesoft.com/exchange/godaddy-scanners)

- [Discovering and Cataloging External Assets with Scanners](https://docs.mulesoft.com/exchange/discovering-and-importing-external-agents)

- [Managing Scanners](https://docs.mulesoft.com/exchange/managing-scanners)
