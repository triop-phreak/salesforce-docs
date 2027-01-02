---
product: Agent Fabric
keywords: scanners, multi-account scan, cross-account scanning, auto-discovery, amazon bedrock, amazon bedrock agentcore, amazon api gateway, multi-tenant, hub role, spoke role, microsoft copilot studio, microsoft foundry, azure ai foundry, power platform environments, azure subscriptions
---

# Scanning Multiple Accounts and Environments

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A single scanner can discover services across more than one account in a provider instead of only
the account, environment, or project its credential points to. Use a multi-account scan when your
organization spreads services across many AWS accounts, Microsoft tenants and Power Platform
environments, or Azure subscriptions and you want one scanner to keep the **Portfolio** catalogs
current for all of them.

Multi-account scanning is available for the Amazon (AWS) and Microsoft scanners. What counts as an
account, and how you turn on a multi-account scan, depends on the provider:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Provider</th><th>Scanned Unit</th><th>How to Turn On a Multi-Account Scan</th></tr></thead><tbody><tr><td><p>Amazon Bedrock, Amazon Bedrock AgentCore Runtime (Agents), Amazon Bedrock AgentCore Runtime (MCP), and Amazon API Gateway</p></td><td><p>AWS accounts, in one or more AWS regions</p></td><td><p>Under <strong>Scan Type</strong>, select <strong>Multiple accounts</strong>. See <a href="#aws-multi-account">Scan Multiple AWS Accounts</a>.</p></td></tr><tr><td><p>Microsoft Copilot Studio</p></td><td><p>Power Platform environments, in one or more Microsoft tenants</p></td><td><p>Leave <strong>Scope</strong> empty, or enter more than one tenant ID. See <a href="#copilot-studio-multi-environment">Scan Multiple Power Platform Environments for Microsoft Copilot Studio</a>.</p></td></tr><tr><td><p>Microsoft Foundry</p></td><td><p>Azure subscriptions, and the Foundry projects in them</p></td><td><p>Leave <strong>Project Endpoint</strong> empty. See <a href="#foundry-multi-subscription">Scan Multiple Azure Subscriptions for Microsoft Foundry</a>.</p></td></tr></tbody></table>

Only AWS scanners have a **Scan Type** choice. Microsoft scanners turn on a multi-account scan
through the fields you leave empty or the tenant IDs you enter.

## Before You Begin

Before getting started, make sure you have:

- Exchange Administrator permission.

- Access to, and active context in, the business group where you want to add the scanner.

- Permission in the provider to create or update the roles, app registrations, or role assignments
  described for your provider in this topic.

For the single-account prerequisites for each provider, see
[Scanner Prerequisites by Provider](scanners-prerequisites-reference).

## How Multi-Account Scans Work

You choose the scan scope when you add the scanner:

- **Specific targets**

  You list the accounts, environments, or projects to scan. The scanner scans only those targets.

- **Auto-discovery**

  You leave the target list empty. The scanner finds every account, environment, or subscription its
  credential can access, then tries to list agents in each one.

Auto-discovery attempts every target that the credential can see, including targets where it isn’t
authorized to read agents. If your credential can see many targets but reads agents in only a few,
scans take longer. To keep scans fast, list specific targets, or limit what the credential can see
in the provider.

### Skipped Targets and Partial Scans

If the scanner can’t access a target, it skips that target and continues with the rest:

- When some targets succeed and others fail, the scan completes as partial. Services discovered
  earlier in the skipped targets stay in **Portfolio**. The scanner doesn’t remove services it
  couldn’t confirm during the run.

- When every target fails with a permission error, the scan fails.

- The scanner retries targets that return rate-limiting errors. It doesn’t retry targets that return
  permission errors, because those errors don’t resolve until you fix the permissions in the
  provider.

To find skipped targets, check the scan’s **Activity Log**. For more information, see
[View Scanner History and Settings](scanners-view-details).

## Scan Multiple AWS Accounts

Amazon Bedrock, Amazon Bedrock AgentCore Runtime (Agents), Amazon Bedrock AgentCore Runtime (MCP),
and Amazon API Gateway scanners support multi-account scans. A multi-account scan uses a
hub-and-spoke model of AWS Identity and Access Management (IAM) roles:

- The **hub role** lives in one AWS account. The IAM user or role for the scanner’s access key
  assumes the hub role.

- A **spoke role** with the same name lives in each AWS account you want to scan. The hub role
  assumes the spoke role in each account to read the services there.

- An **external ID** on each spoke role’s trust policy makes sure only your scanner can assume it.

For Amazon API Gateway, policy write isn’t supported on APIs discovered through a hub role. To apply
policies, use a single account scan. See
[Amazon API Gateway Specific Behavior](policies-provider-reference#aws-specific-behavior).

### Set Up IAM Roles in AWS

1.  In the AWS account for the scanner’s access key, allow the access key’s IAM user or role to
    assume the hub role (`sts:AssumeRole` on the hub role ARN).

2.  In the AWS account you use as the hub, create the hub role:

    - In the hub role’s trust policy, trust the scanner’s IAM user or role so that it can assume the
      hub role. The `sts:AssumeRole` permission from the previous step is only one side of the role
      chain. The hub role must also trust the scanner’s identity.

    - Allow the hub role to assume the spoke role in each target account (`sts:AssumeRole` on
      `arn:aws:iam::<account-id>:role/<spoke-role-name>`).

    - To use auto-discovery, also grant the hub role `organizations:ListAccounts`. For
      auto-discovery, the hub role must be in your AWS Organizations management account or in a
      delegated administrator account. A hub role in an ordinary member account can’t list the
      organization’s accounts.

3.  In each AWS account you want to scan, create the spoke role with the same role name.

    Grant the spoke role the scanner permissions for your platform, the same permissions a single
    account scan needs. See your platform’s entry in
    [Scanner Prerequisites by Provider](scanners-prerequisites-reference).

4.  In each spoke role’s trust policy, trust the hub role and require your external ID.

    ```json
    {
      "Version": "2012-10-17",
      "Statement": [
        {
          "Effect": "Allow",
          "Principal": { "AWS": "arn:aws:iam::<hub-account-id>:role/<hub-role-name>" },
          "Action": "sts:AssumeRole",
          "Condition": {
            "StringEquals": { "sts:ExternalId": "<external-id>" }
          }
        }
      ]
    }
    ```

### Configure the Scanner

1.  From **Platform** > **Providers**, select **Amazon**.

2.  In **Connect to Provider**, under **Platform**, select the platform to scan: **Amazon Bedrock**,
    **Amazon Bedrock AgentCore Runtime (Agents)**, **Amazon Bedrock AgentCore Runtime (MCP)**, or
    **Amazon API Gateway**.

3.  Enter the **AWS Access Key ID** and **AWS Secret Access Key**.

4.  Under **Scan Type**, select **Multiple accounts**.

5.  Enter the role details:

    - **Hub Role ARN**: The Amazon Resource Name (ARN) of the hub role, for example,
      `arn:aws:iam::123456789012:role/HubRoleName`.

    - **Spoke Role Name**: The name of the spoke role you created in each target account.

    - **External ID**: The external ID you set in the spoke role trust policies.

6.  Choose the accounts to scan in **Account IDs**:

    - To scan specific accounts, enter each 12-digit AWS account ID.

    - To use auto-discovery, leave the field empty. The hub role needs `organizations:ListAccounts`.

7.  Choose the regions to scan in **Target Regions**:

    - To scan specific regions, select one or more regions.

    - To scan only the primary region you select in **AWS Region**, leave the field empty.

8.  In **AWS Region**, select the region.

9.  For Amazon API Gateway, select the API types to scan in **API Types**.

10. Click **Test Connection** and confirm the connection succeeds.

    **Test Connection** assumes the hub role, then the spoke role, and then makes a test call, such
    as `apigateway:GET` for Amazon API Gateway. If a call is denied, it shows the AWS error, such as
    `AccessDenied`. A successful test doesn’t confirm the other permissions.

11. Click **Continue**, then name, schedule, and save the scanner to complete setup.

## Scan Multiple Power Platform Environments for Microsoft Copilot Studio

A Copilot Studio scanner uses one app registration across all the environments it scans. It requests
a separate token for each environment’s Dataverse URL, so the app must be set up in every
environment you want to scan.

Copilot Studio doesn’t have a **Scan Type** choice. To scan more than one environment, leave
**Scope** empty. To scan more than one Microsoft tenant, enter several tenant IDs.

### Set Up the App in Each Environment

1.  Make sure the app registration can list Power Platform environments in your tenant.

2.  In each environment you want to scan, add the app as an Application User and assign it the
    Copilot Studio Scanner role.

    If the app isn’t an Application User in an environment, the scanner skips that environment.

### Configure the Scanner

1.  Create and authorize the connection by using the **OAuth** authentication scheme, as described
    in [Scanner OAuth Authorization](scanners-add-from-providers#scanner-oauth-authorization).

2.  Choose the environments to scan in **Scope**:

    - To scan one environment, enter its Dataverse environment URL.

    - To use auto-discovery, leave the field empty.

3.  To scan more than one Microsoft tenant, enter each tenant ID in **Tenant ID**.

During auto-discovery, the scanner scans only environments that are enabled and that have a
Dataverse database. In each environment, it discovers only published copilots and skips Microsoft
system bots.

## Scan Multiple Azure Subscriptions for Microsoft Foundry

A Foundry scanner uses one service principal across all the subscriptions it scans. With
auto-discovery, the scanner lists the subscriptions the service principal can access, the Azure AI
Services and Azure OpenAI resources in each subscription, and the projects in each resource, then
lists agents in each project.

Foundry doesn’t have a **Scan Type** choice. To scan more than one subscription, leave **Project
Endpoint** empty.

### Set Up Access in Azure

1.  Assign the service principal the Reader role on each subscription you want to scan.

    The scanner discovers only subscriptions where the service principal has a role assignment. If
    it finds no enabled subscriptions, the scan reports a partial failure and asks you to check the
    Reader role.

2.  Assign the service principal the Azure AI Developer role on each Foundry project you want to
    scan.

    \=== Configure the Scanner

3.  Create the connection with your tenant ID, client ID, and client secret.

4.  Choose the projects to scan in **Project Endpoint**:

    - To scan a specific project, enter its project endpoint URL.

    - To use auto-discovery, leave the field empty.

During auto-discovery, the scanner scans only enabled subscriptions and only Azure AI Services and
Azure OpenAI resources that have an endpoint.

## See Also

- [Enable Automated Service Discovery](scanners-add-from-providers)

- [Scanner Prerequisites by Provider](scanners-prerequisites-reference)

- [View Scanner History and Settings](scanners-view-details)

- [Run and Manage Scanners](scanners-manage)
