---
product: Exchange
---

# Adding a Scanner for Amazon Bedrock AgentCore MCP

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync MCP servers from Amazon Bedrock AgentCore MCP Gateway
into Exchange. Then you can govern the MCP servers and consume them in other applications.

## Before You Begin

Before adding the scanner, verify that you have these prerequisites:

For discovering and importing MCP servers:

- An active AWS account to register and host MCP servers

- Amazon access key ID

- Amazon secret access key

- Amazon region

- Exchange Administrator permission

- An IAM user with an inline policy that allows these permissions:

  - bedrock-agentcore:ListAgentRuntimes

  - bedrock-agentcore:GetAgentRuntime

  - bedrock-agentcore:ListAgentRuntimeVersions

  - bedrock-agentcore:ListAgentRuntimeEndpoints

  - bedrock-agentcore:InvokeAgentRuntime

For more information, see the
[Amazon Bedrock documentation](https://docs.aws.amazon.com/bedrock-agentcore/).

## Add a Scanner for Amazon AgentCore

1.  Verify that you are in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  In **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and local time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: Auto-resolve or Ask to review.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Amazon</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>AWS AgentCore</strong>.</p></td></tr><tr><td><p><strong>Service Type</strong></p></td><td><p>Select <strong>MCPs</strong>.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p>Select <strong>Access key</strong>.</p></td></tr><tr><td><p><strong>Access Key ID</strong></p></td><td><p>Enter the access key ID.</p></td></tr><tr><td><p><strong>Secret Access Key</strong></p></td><td><p>Enter the secret access key.</p></td></tr><tr><td><p><strong>AWS Region</strong></p></td><td><p>Select a region.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## See Also

- [Amazon scanners](aws-scanners)

- [Discovering and Cataloging External Assets with Scanners](discovering-and-importing-external-agents)

- [MCP scanners](mcp-scanners)

- [Managing Scanners](managing-scanners)
