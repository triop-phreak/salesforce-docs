---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6f54c9eab05c8915899cf39f6cb5c3723915c677ff7a2f175ed52b63ed64c7e6
title: Use Credentials Stored in External Vaults
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/vaults-manage.md
canonical_url: https://docs.mulesoft.com/agent-fabric/vaults-manage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 014570aa00d6019a04c82eaf51dd8965612bfa22578e90f02169ecf45c6a9a3b
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: external vaults, secrets manager, AWS Secrets Manager, Azure Key Vault, HashiCorp Vault, authentication method, model proxy
---

# Use Credentials Stored in External Vaults

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

An external vault connects your third-party secrets manager to the enhanced experience. API keys and
other credentials stay in that vault. MuleSoft stores only metadata (zero-copy), such as secret
names and paths, and reads the value from the vault when a model proxy or other service needs the
value. MuleSoft never stores, displays, or logs secret values.

A vault isn’t a scanner. Scanners discover services and add them to Portfolio catalogs. A vault only
syncs secret metadata, so it doesn’t add items to Portfolio.

> [!NOTE] Automate vault onboarding and management using the MuleSoft MCP Platform Server. For
> details, see [onboard\_vault](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools-platform#onboard-vault)
> and related Secrets Manager tools in the MuleSoft MCP Platform Server Tool Reference.

## Before You Begin

To register an external vault, you need:

- An Anypoint Platform account.

- Access to the external secrets manager you want to connect, including its endpoint URL and
  credentials.

- You can’t change a vault’s name after you create it.

- These Anypoint Platform permissions:

  - Exchange: Exchange Administrator

  - Exchange: Exchange Contributor

  - API Manager: API Creator

  - API Manager: Manage Policies

  - Secrets Manager: View Vault Integrations

  - Secrets Manager: Manage Vault Integrations

  For more information, see [Agent Fabric Permissions](https://docs.mulesoft.com/agent-fabric/get-started#permissions).

For a list of vault credentials and setup fields, see
[Scanner Prerequisites by Provider](https://docs.mulesoft.com/agent-fabric/scanners-prerequisites-reference).

## Authentication Methods

When you register a vault, you select an **Authentication Method**. Select the method that your
secrets manager already uses for applications. The method that you select at registration is the
method that this connection uses.

### AWS Secrets Manager Authentication

**AWS Static**

MuleSoft authenticates with a long-lived **Access Key ID** and **Secret Access Key**. Choose **AWS
Static** when that access key is allowed to read Secrets Manager directly.

**AWS Assume Role**

MuleSoft authenticates with an access key ID and secret access key, then uses a role ARN so the
connection runs as that role instead of as the access key’s identity. Choose **AWS Assume Role**
when a role controls access to secrets, such as a role in another AWS account or a role that has
only Secrets Manager permissions. **External ID** is a value that you set on the role so that only
this MuleSoft connection can assume the role.

### Azure Key Vault Authentication

Both Azure methods authenticate as a Microsoft Entra app registration (a service principal) that you
create for MuleSoft. The difference is how that app proves its identity.

**Azure Sp Secret** (Microsoft Entra Service Principal Secret)

The app proves its identity with a client secret, which is a string such as a password. Choose
**Azure Sp Secret** when your directory issues client secrets for apps.

**Azure Sp Certificate** (Microsoft Entra Service Principal Certificate)

The app proves its identity with a client certificate and private key in PEM format, instead of a
secret. Choose **Azure Sp Certificate** when your company requires certificate-based authentication
for apps.

### HashiCorp Vault Authentication

**HashiCorp AppRole**

AppRole is the only authentication method that HashiCorp Vault supports. Applications log in to
HashiCorp Vault with a role ID that identifies the role and a secret ID that is the credential.
Provide a TLS CA certificate in PEM format when your HashiCorp Vault server uses a certificate that
MuleSoft doesn’t trust by default.

## Register AWS Secrets Manager

Choose **AWS Static** or **AWS Assume Role** to match how your applications already reach Secrets
Manager. See [AWS Secrets Manager Authentication](#aws-secrets-manager-authentication).

1.  Log in to the MuleSoft enhanced experience with an account that has the required permissions.

2.  From **Platform** > **Providers**, select Amazon.

3.  Select **Add Provider**, then select **AWS Secrets Manager**.

4.  Select the Anypoint environment whose services will use this vault.

5.  Select the authentication method, then provide the identity that method uses:

    - **AWS Static**: an access key ID and secret access key that can read Secrets Manager directly.

    - **AWS Assume Role**: an access key that can call STS AssumeRole, the ARN of the role that is
      allowed to read secrets, and the external ID that you set on that role so only this connection
      can assume it.

6.  Enter the Secrets Manager endpoint as the **Vault URL**, for example
    `https://secretsmanager.us-east-1.amazonaws.com`. Set the AWS region to match that endpoint.

7.  To sync only secrets whose names start with a given string, set a secret name prefix. Leave it
    empty to discover every secret these credentials can read.

8.  (Optional) Select **Test Connection** to verify the connection before you save it.

    The test runs a live handshake between the MuleSoft control plane and your vault, so it can take
    a moment.

9.  Select **Connect**.

## Register Azure Key Vault

Both methods sign in as a Microsoft Entra app registration (a service principal). Choose **Azure Sp
Secret** or **Azure Sp Certificate** for how that app proves its identity. See
[Azure Key Vault Authentication](#azure-key-vault-authentication).

1.  Log in to the MuleSoft enhanced experience with an account that has the required permissions.

2.  Select **Platform** > **Providers**, then select **Microsoft**.

3.  Select **Add Provider**, then select **Azure Key Vault**.

4.  Select the Anypoint environment whose services will use this vault.

5.  Select the authentication method, then provide the proof that method uses:

    - **Azure Sp Secret**: the client secret issued for the app registration.

    - **Azure Sp Certificate**: the client certificate and private key, both in PEM format.

6.  Enter the Key Vault URL, for example `https://my-vault.vault.azure.net`. Identify the app with
    its client ID and your Microsoft Entra directory with the tenant ID.

7.  (Optional) Select **Test Connection** to verify the connection before you save it.

8.  Select **Connect**.

## Register HashiCorp Vault

HashiCorp Vault authenticates with AppRole only. The role ID identifies the role. The secret ID is
the credential. See [HashiCorp Vault Authentication](#hashicorp-vault-authentication).

1.  Log in to the MuleSoft enhanced experience with an account that has the required permissions.

2.  From **Platform** > **Providers**, select HashiCorp.

3.  Select the Anypoint environment whose services will use this vault.

4.  Select **HashiCorp AppRole**.

5.  Enter the Vault address, for example `https://vault.example.com:8200`.

6.  Enter the role ID and secret ID. If your Vault server uses a certificate that MuleSoft doesn’t
    trust by default, also provide a TLS CA certificate in PEM format.

7.  Under **Connection Configuration**, set the values for:

    - **KV Version**: for a `kv` engine, which KV API that engine uses in Vault. Version 1 and
      version 2 list and read secrets on different paths, so copy the version that is enabled on the
      engine. The wrong version makes discovery fail. Version 2 also keeps secret history in Vault.
      MuleSoft still syncs names and reads the current value.

    - **Engine Type**: `kv` or `pki`. Use `kv` when this mount stores static secrets such as API
      keys. Use `pki` when this mount is Vault’s certificate engine and the credentials you need are
      certificates.

    - **Mount**: the path where that engine is enabled in Vault, for example `secret` or `pki`. Ask
      your Vault admin for this value. Don’t put folders that live under the engine here.

    - **Path**: the folder under the mount to discover, for example `prod/mulesoft`. Use this to
      limit what MuleSoft imports from that engine.

      For HashiCorp Vault Enterprise, set **Namespace** to the namespace that contains this engine.
      A namespace is a separate Vault environment on the same cluster. Open-source Vault has no
      namespaces, so leave this empty.

8.  (Optional) Select **Test Connection** to verify the connection before you save it.

9.  Select **Connect**.

## Review Secrets and Connection Health

After you connect, the vault detail page opens. Confirm that MuleSoft can reach the vault and that
secret metadata appeared.

1.  Log in to the MuleSoft enhanced experience with an account that has the required permissions.

2.  From **Platform** > **Providers**, open the vault.

    The header shows the creation date and the last scan time.

3.  Select **Overview** to review sync activity.

    - A health check confirms that MuleSoft can still reach the vault. It doesn’t add, remove, or
      update secrets.

    - A metadata sync records secrets that are added, removed, or updated.

4.  To refresh secret metadata after secrets are added, removed, or renamed in the vault, select
    **Sync Now**.

    The sync runs in the background. Each run appears in **Sync Activity**.

5.  Select **Secrets** to review the secret names and paths that MuleSoft discovered.

    MuleSoft doesn’t show the secret values. **Used By** shows which MuleSoft resources reference a
    secret. A dash means that no resource in the enhanced experience references the secret yet.
    Search by name when the list is long.

To change credentials or delete the vault, use **Settings**. See
[Edit or Delete a Vault](#edit-or-delete-a-vault).

## Edit or Delete a Vault

To update connection details or rotate a credential:

1.  Log in to the MuleSoft enhanced experience with an account that has the required permissions.

2.  From **Platform** > **Providers**, open the vault and select **Settings**.

    The tab shows the provider, Anypoint environment, and authentication method.

3.  Select **Edit Settings**, make your changes, and select **Save**.

4.  Optionally, select **Test Connection** before you save.

5.  To remove the vault, select **Delete Integration** and confirm. Deleting the integration removes
    its stored credentials and discovered secrets.

## Use a Vault Secret in a Model Proxy

When you configure authentication for a model proxy, select a secret in your registered vault
instead of pasting a key into MuleSoft. The proxy resolves the value from the vault at runtime.

1.  Log in to the MuleSoft enhanced experience with an account that has the required permissions.

2.  From **Portfolio** > **Model Proxies**, select **Add Model Proxy**.

3.  In **Authentication**, select **From Vault**.

4.  From **Credential from Vault**, select the secret.

5.  Select **Save**.

For model proxy setup, see [Create and Manage Model Proxies](https://docs.mulesoft.com/agent-fabric/model-proxy).

## See Also

- [Secure Services in Your Portfolio](https://docs.mulesoft.com/agent-fabric/services-secure)

- [View and Manage Provider Connections](https://docs.mulesoft.com/agent-fabric/providers-manage)

- [Enable Automated Service Discovery](https://docs.mulesoft.com/agent-fabric/scanners-add-from-providers)

- [Scanner Prerequisites by Provider](https://docs.mulesoft.com/agent-fabric/scanners-prerequisites-reference)

- [Create and Manage Model Proxies](https://docs.mulesoft.com/agent-fabric/model-proxy)
