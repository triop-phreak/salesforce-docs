---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: db652abc80c2f609ce65e33398343e2d9c0a62171ce3b69e4a8c73b65d1a89b1
title: Adding a Scanner for Amazon Bedrock
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/adding-amazon-bedrock-scanner.md
canonical_url: https://docs.mulesoft.com/exchange/adding-amazon-bedrock-scanner
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 725326a9907ee62d58efa5709116b2bada484292dfa70627d50f1e611be38374
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Adding a Scanner for Amazon Bedrock

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync agents from Amazon Bedrock into Exchange. Then you can
govern the agents and consume them in other applications.

## Before You Begin

Before adding the scanner, verify that you have these prerequisites:

- Exchange Administrator permission

- Knowledge about the Amazon Web Services region where the agents are deployed.

- Amazon Bedrock access key ID

- Amazon Bedrock secret access key

- Ensure you have these Amazon Bedrock permissions:

  - bedrock:ListAgents

  - bedrock:GetAgent

  - bedrock:ListAgentAliases

  - bedrock:GetAgentAlias

  - bedrock:ListAgentVersions

  - bedrock:GetAgentVersion

- To make sure the scanner discovers the agent, assign an alias and link that alias to a version.
  The scanner ignores agents without an invocable URL.

## Add a Scanner for Amazon Bedrock

1.  Verify that you are in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: <strong>Auto-resolve</strong> or <strong>Ask to review</strong>.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Amazon</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>AWS Bedrock</strong>.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p>Select <strong>Access key</strong>.</p></td></tr><tr><td><p><strong>Access Key ID</strong></p></td><td><p>Enter the access key ID.</p></td></tr><tr><td><p><strong>Secret Access Key</strong></p></td><td><p>Enter the secret access key.</p></td></tr><tr><td><p><strong>AWS Region</strong></p></td><td><p>Select a region.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## See Also

- [Amazon Scanners](https://docs.mulesoft.com/exchange/aws-scanners)

- [Discovering and Cataloging External Services with Scanners](https://docs.mulesoft.com/exchange/discovering-and-importing-external-agents)

- [Managing Scanners In Exchange](https://docs.mulesoft.com/exchange/managing-scanners)
