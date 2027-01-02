---
product: Exchange
---

# Adding a Scanner for Microsoft Foundry

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync agents from Microsoft Foundry into Exchange. Then you
can govern the agents and consume them in other applications.

## Before You Begin

This setup requires specific configurations and access privileges within the Azure environment to
enable the agent scanner to access and list Microsoft Foundry agents.

- Prerequisites

  - An Active Azure Subscription is required for creating a Microsoft Foundry project.

  - An Azure App Registration must be completed in the Azure portal to generate necessary
    credentials in the Azure portal.

  - A new project created using the resource type, Microsoft Foundry resource.

- Required Configuration Values

  These values, which are obtained during the Azure App registration setup, are required for scanner
  configuration:

  - Tenant ID (Directory ID)

  - Client ID (Application ID)

  - Client Secret

- Required Permissions and Roles:

  - The application principal from the prerequisite step must be assigned the Cognitive Services
    User role within the Azure portal to grant the scanner access.

- Scanner Configuration Limitations:

  Agent listing is project-specific:

  - The user must provide all corresponding Project IDs during scanner configuration if agents are
    spread across multiple projects.

  - A new scanner configuration is required for every new project created.

  For more information, see the
  [Microsoft Foundry documentation](https://learn.microsoft.com/en-us/azure/ai-foundry/).

- Optional: Azure AI Search access

  To publish the Azure AI Search index name for agents that use a Foundry IQ knowledge base, grant
  the scanner read-only access to your Azure AI Search service. See
  [Publish the Azure AI Search Index Name](#publish-index-name).

## Add a Scanner for Microsoft Foundry

1.  Verify that you’re in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  In **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and local time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: Auto-resolve or Ask to review.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Azure AI Foundry</strong>.</p></td></tr><tr><td><p><strong>Asset Type</strong></p></td><td><p>Only agents are supported.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p>Select <strong>OAuth 2 Client Credentials</strong>.</p></td></tr><tr><td><p><strong>Tenant ID</strong></p></td><td><p>Enter the directory ID.</p></td></tr><tr><td><p><strong>Client ID</strong></p></td><td><p>Enter the application ID.</p></td></tr><tr><td><p><strong>Client Secret</strong></p></td><td><p>Enter the client secret.</p></td></tr><tr><td><p><strong>Project Endpoints</strong></p></td><td><p>Enter the project endpoint URLs separated by commas. Confirm you’re using the public endpoint, not a private or VNet-restricted endpoint. If the connection fails, verify your endpoint type matches your network configuration, as private endpoints may not be accessible to the scanner running on AWS infrastructure.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## Publish the Azure AI Search Index Name

This setup is optional. For agents that use a Foundry IQ knowledge base, the scanner can publish the
name of the underlying Azure AI Search index as `index_name` in the agent’s Foundry IQ metadata.
Without this setup, the scan succeeds, but the scanner publishes only the knowledge base name and
logs a warning.

Complete this one-time setup for each Azure AI Search service.

1.  Set API access control:

    1.  In the Azure portal, open the Azure AI Search service and go to **Settings** > **Keys**.

    2.  Set **API access control** to **Both** or **Role-based access control**.

        The default, **API keys**, rejects the scanner’s Microsoft Entra token with a 403 error. The
        Contributor role on the service is enough to change this setting.

2.  Create a custom role with only these actions:

    - `Microsoft.Search/searchServices/read`

    - `Microsoft.Search/searchServices/knowledgeBases/read`

    - `Microsoft.Search/searchServices/knowledgeSources/read`

    Set the assignable scope to the subscription or resource group that contains the Search service.
    The built-in Search Service Contributor role also works, but it grants more access than needed.
    The Search Index Data Reader role isn’t sufficient because it covers querying documents, not
    reading object definitions.

3.  On the Search service, go to **Access control (IAM)** and click **Add role assignment**.

4.  Assign the custom role to the app registration whose client ID you entered in the Azure AI
    Foundry connection.

    Creating and assigning roles requires the Owner, User Access Administrator, or Role Based Access
    Control Administrator role. Role changes can take up to 10 minutes to take effect.

> [!NOTE]
>
> - The custom role is read-only. It doesn’t allow writes, admin keys, or access to documents.
>
> - The scanner supports only Azure AI Search services in the Azure public cloud
>   (`*.search.windows.net`), and it skips services it can’t reach, for example services behind a
>   private endpoint.

### Verify the Index Name

After a scan, if you have a knowledge base in the agent, check that the agent’s metadata includes
`extensions.foundry_iq[0].index_name`. If the field is missing, check the scanner log for a warning
that names the Search service:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Log</th><th>Cause</th><th>Resolution</th></tr></thead><tbody><tr><td><p><code>rejected the credential (status 401 or 403)</code></p></td><td><p><strong>API access control</strong> is still set to <strong>API keys</strong>, or the app registration cannot read knowledge bases and knowledge sources.</p></td><td><p>Set <strong>API access control</strong> to <strong>Both</strong> or <strong>Role-based access control</strong>. Then confirm that the custom role is assigned to the app registration on the Search service.</p></td></tr><tr><td><p><code>is not visible to the credential in Azure Resource Graph</code></p></td><td><p>The custom role is missing <code>Microsoft.Search/searchServices/read</code>, or the Search service is in a different tenant than the scanner.</p></td><td><p>Add the action to the custom role and confirm the assignment is on the Search service. Use a Search service in the scanner’s tenant.</p></td></tr><tr><td><p><code>Azure Resource Graph rejected the credential</code></p></td><td><p>The app registration cannot query Azure Resource Graph.</p></td><td><p>Confirm that the custom role is assigned to the app registration, and then scan again.</p></td></tr></tbody></table>

If the log has no warning, the knowledge base might use several indexes. The scanner publishes
`index_name` only when the sources of a knowledge base use exactly one distinct index. If the
sources use several indexes, or the scanner can’t read a source, the scanner omits the field.

## See Also

- [Microsoft scanners](microsoft-scanners)

- [Discovering and Cataloging External Assets with Scanners](discovering-and-importing-external-agents)

- [Managing Scanners](managing-scanners)
