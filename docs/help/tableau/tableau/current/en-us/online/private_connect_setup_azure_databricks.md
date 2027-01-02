---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4dc02269835edd521cc9f1f8785da87eb971b7a570ab2302e1e0da8b0a82fec3
title: Outbound Private Connect for Databricks on Azure
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/private_connect_setup_azure_databricks.md
canonical_url: https://help.tableau.com/current/online/en-us/private_connect_setup_azure_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b181d057a1efa1ad325ad6ea69771baf9728a2034f0819db74297117e98707e5
description: Set up a private connection for Databricks on Azure in Tableau Cloud.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Outbound Private Connect for Databricks on Azure

This topic covers setup information specific to the data provider. General information on setting up a private connection is in [Outbound Private Connect](https://help.tableau.com/current/online/en-us/private_connect_setup_overview.htm), and information on setting up the Tableau Cloud endpoint is in [Outbound Private Connection Set Up: Tableau Cloud](https://help.tableau.com/current/online/en-us/private_connect_setup_tableau_cloud.htm).

Note: If you are migrating from Tableau Bridge, make sure the connection address isn't inside any Tableau Bridge domains that you have added to your tenant. Otherwise, you may run into routing issues. For more information, see [Remove Bridge domains](https://help.tableau.com/current/online/en-us/private_connect_migrate_from_bridge.htm#Remove).

## Prerequisites

- Your Azure Databricks workspace is on the Premium tier, which Azure Private Link requires.
- You can approve private endpoint connections on your Azure Databricks workspace in the Azure portal. This typically requires the Owner or Contributor role on the workspace. If you configure a storage account, you need the same permission on that storage account.

## Tableau Cloud information for the data provider

After you create the private connection, Tableau Cloud requests a private endpoint connection, and you approve it in the Azure portal. See [Approve the private endpoint in Azure](#approve-endpoint). Tableau Cloud owns the private endpoint and its DNS, so you don't need to change DNS settings. You don't need to change your workspace's public network access setting for Private Link.

## Data provider information for Tableau Cloud

From the Azure portal, get these values for the workspace you want Tableau Cloud to connect to. If your workspace has a storage account that you want to reach over the private connection, also get the storage account values. In the Azure portal, you can find the Workspace Azure Resource ID on the workspace's Properties page, or in its JSON View.

For help finding these values, see [Get identifiers for workspace objects](https://learn.microsoft.com/en-us/azure/databricks/workspace/workspace-details) in the Azure Databricks documentation and [Get storage account configuration information](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-get-info) in the Azure Storage documentation.

<table class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><strong>TCM field</strong></td><td><strong>Format</strong></td></tr><tr><td><span class="uicontrol">Databricks Workspace URL</span></td><td><code>adb-&lt;workspace_id&gt;-&lt;number&gt;.azuredatabricks.net</code></td></tr><tr><td><span class="uicontrol">Workspace Azure Resource ID</span></td><td><code>/subscriptions/&lt;subscription_id&gt;/resourceGroups/&lt;resource_group&gt;/providers/Microsoft.Databricks/workspaces/&lt;workspace_name&gt;</code></td></tr><tr><td><span class="uicontrol">Databricks Storage Account URL</span></td><td><code>&lt;storage_account_name&gt;.blob.core.windows.net</code></td></tr><tr><td><span class="uicontrol">Databricks Storage Account Resource ID</span></td><td><code>/subscriptions/&lt;subscription_id&gt;/resourceGroups/&lt;resource_group&gt;/providers/Microsoft.Storage/storageAccounts/&lt;storage_account_name&gt;</code></td></tr></tbody></table>

## Create the private connection in TCM

1. Log in to Tableau Cloud Manager (TCM).
2. Go to Settings.
3. Select the Private Connect tab.
4. Under Outbound Connections, select Create.
5. For Cloud Provider, select Azure.
6. For Data Provider, select Databricks.
7. Select Next.
8. Enter a Name, and optionally a Description.
9. Select the Region. Select the AWS region where your Tableau Cloud site is located, because Tableau Cloud runs in AWS.
10. Under Account, enter the Databricks Workspace URL and the Workspace Azure Resource ID.
11. Under Storage Account, leave Enable configuration for Storage Account turned on, and enter the Databricks Storage Account URL and the Databricks Storage Account Resource ID.
    
    If your Databricks workspace doesn't have a storage account, or you don't want a private connection to it, turn off Enable configuration for Storage Account. The Databricks Storage Account URL and Databricks Storage Account Resource ID fields are then hidden.
12. Select Create.

## Approve the private endpoint in Azure

After you create the private connection, Tableau Cloud requests a private endpoint connection to your Azure Databricks workspace. You must approve the request. For more information about how Azure handles private endpoint connection requests, see [Manage Azure private endpoints](https://learn.microsoft.com/en-us/azure/private-link/manage-private-endpoint#private-endpoint-connections) in the Azure Private Link documentation.

1. In TCM, select Sync in the private connection's Actions menu (...).
2. In the Azure portal, go to your Azure Databricks workspace. Under Settings, select Networking, and then select the Private endpoint connections tab. Find the private endpoint connection whose Connection state is Pending.
    
    If the private endpoint doesn't appear, select Sync in TCM again, and then refresh the Azure portal.
3. Select the private endpoint connection, and then select Approve. The Connection state changes to Approved.
4. If you enabled the storage account configuration, go to the storage account in the Azure portal. Under Security + networking, select Networking, and then select the Private endpoints tab. Select the private endpoint whose Connection state is Pending, and then select Approve.

## Check the status

In TCM, select Sync in the private connection's Actions menu (...) until the status is Ready. Provisioning can take up to 30 minutes. After the status is Ready, assign the private connection to sites.