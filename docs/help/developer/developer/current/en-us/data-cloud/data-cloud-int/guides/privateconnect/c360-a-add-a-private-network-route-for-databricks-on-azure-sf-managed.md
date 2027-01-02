---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41a95dbfe10d5156499f61ca950a40acab82c00d090533f7ef39e43959c732a5
title: Add a Salesforce-Managed Private Network Route for Databricks on Azure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-add-a-private-network-route-for-databricks-on-azure-sf-managed.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-databricks-on-azure-sf-managed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b24f08bc56ff3bf943d9790f161eb17b80a13f29f223b9984002b86da4a73d85
products:
  - Data 360
---
# Add a Salesforce-Managed Private Network Route for Databricks on Azure

Connect Data 360 to your Azure Databricks workspace by using Private Connect Multicloud for a Salesforce-managed private network connection. Salesforce provisions and maintains the cross-cloud connection on your behalf, without needing you to configure Azure. In general, you authorize Salesforce private endpoints from your Azure environment as follows: two endpoints for a private workspace storage and one endpoint for public workspace storage.

## Editions 

Available in: **All Editions** supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

## Permissions 

| User Permissions Needed                |                                                                                                                  |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| To create a Databricks network route:  | Data 360 Architect permission set **and** Manage External Connections **or** Customize Application permission. |
| To administer an Azure Databricks workspace | Databricks account admin                                                                                         |
| To approve Salesforce private Endpoints in Azure | Network Contributor or equivalent role on the Azure Databricks workspace and on the Databricks workspace storage account |


Note the following limitations before you begin:

* Front-end Azure Private Link to Azure Databricks requires the Azure Databricks Premium Tier.
* Private Connect Multicloud isn't available in all Data 360 regions, but your Azure Databricks workspace can run in any Azure region. The Supported Regions table lists the regions available in Data 360.

Supported Regions

| Supported Data 360 Regions |               |               |
| --------------------------- | ------------- | ------------- |
| us-west-2                    | us-east-2     | ap-south-1    |
| us-east-1                    | ca-central-1  | ap-southeast-1|
| sa-east-1                    | eu-west-2     | ap-southeast-2|
| eu-west-3                    | eu-central-1  | ap-northeast-1|
| eu-central-2                 | eu-north-1    | ap-northeast-2|
| eu-south-1                   |               |               |

## Prepare for Databricks Integration

To make sure you’re prepared to integrate Data 360 with Databricks, verify you have completed all of the required steps.

* A workspace running on the Azure Databricks Premium Tier.
* An Owner or Contributor role on the Azure subscription that contains the Databricks workspace and on the workspace's managed resource group.
* Workspace admin access in Azure Databricks.
* Your Azure Databricks workspace can accept inbound front-end Private link connections. Front-end Private Link secures all external connections to the workspace, including JDBC connections from Data 360. It doesn't require VNet injection or back-end (classic compute plane) Private Link. For more information, see Configure Inbound Private Link in the Azure Databricks documentation.
* The Databricks Workspace Storage Account is accessible. The Databricks JDBC driver uses Cloud Fetch to download SQL warehouse query results. Databricks temporarily stages query result data in the workspace's Databricks workspace storage account, a separate location from where your data persists. Private Connect Multicloud provisions a separate private endpoint to that storage account so that result data returns over the private connection. For more information about Cloud Fetch, see How We Achieved High-bandwidth Connectivity With BI Tools on the Databricks blog. For more information on allowing access to the storage account, see Connect services outside Azure Databricks to the storage account.
* A SQL warehouse for Data 360 to connect to. See Create an SQL Warehouse in the Azure Databricks documentation.

### Step 1: Gather Databricks information

Gather the Azure Databricks configuration values that Data 360 requires to establish the private network connection.

1. In the Azure portal, as a user with read access to the Databricks workspace and its managed resource group, open your Azure Databricks workspace resource. Select the Overview page and record:
   1. The **Azure Workspace URL**, in the format `adb-{workspace-id}.{n}.azuredatabricks.net`. Don't include `https://` or a trailing `/`.
   1. The **Managed Resource Group Name**. Azure Databricks creates this resource group when you create the workspace and then stores the workspace's Databricks workspace storage account inside it. You need the Managed Resource Group name to locate the storage account resource in step 1c of this section.
1. Open the JSON view of the workspace resource and record the workspace's *full* **Azure resource ID**.
1. If your Databricks workspace storage account root is private, perform this step. If it is publicly accessible, you can skip this step. Open the workspace's managed resource group. 
   In the workspace's managed resource group, find the Storage account (usually named dbstorage…). This holds the Databricks workspace root storage account. Open the storage account resource and record:
   1. The Storage account name from the Overview page.
   1. The full Azure resource ID from the storage account's JSON view.
1. In Azure Databricks, as a workspace admin:
   1. Select SQL Warehouses and select the SQL warehouse that Data 360 connects to.
   1. On the warehouse details page, select the Connection details tab and record the HTTP path.
1. Use the values that you gathered in this stage to create the private network route (PNR) in Stage 2 and set up the data federation connection in Stage 3. The values you gathered from Databricks map to Data 360 values.

#### Resource Table 

| Value From Databricks | Value for Data 360 | Example |
| --------------------- | ------------------ | ------- |
| Workspace URL (without https://) | Databricks Workspace URL | `adb-{workspace-id}.{n}.azuredatabricks.net` |
| Azure resource ID (for the workspace) | Databricks Workspace Azure Resource ID | `/subscriptions/{subscription-id}/resourceGroups/{resource-group-name}/providers/Microsoft.Databricks/workspaces/{workspace-name}` |
| Storage account name(with .blob.core.windows.net appended) | Databricks Internal Stage Azure Resource ID | `/subscriptions/{subscription-id}/resourceGroups/{managed-resource-group-name}/providers/Microsoft.Storage/storageAccounts/{storage-account-name}` |
| HTTP path | Http Path (in the **New Databricks Source** dialog when creating a Databricks data federation connection) | `/sql/1.0/warehouses/{warehouse-id}` |

### Step 2: Create the Private Network Route in Data 360

Create the Salesforce-managed private network route in Data 360.

1. From the **App Launcher**, select **Data Cloud**.
1. From **Setup**, in the Quick Find box, enter **Data Cloud Setup**, and then select **Data Cloud Setup**.
1. Expand **Admin Tools**, select **Private Connect**, and click **New**.
1. On the **Add Private Network Route** page, select the **Databricks** tile.
1. In the **Select a Network** panel, select **Azure**, and then click **Add Private Network Route**.
1. From the **Choose Management** menu, select **Salesforce-Managed**, and then click **Next**.
1. On the **Configure Databricks Private Network Route** page, enter these values:
   1. **Route Name**: Enter a name that identifies the route.
   1. **Route API Name**: Data 360 autopopulates this field based on the route name.
   1. **Description**: Optionally enter a description of the connection.
1. Under **Step 1: Account**, enter these values:
   1. **Databricks Workspace URL**: Enter the workspace URL you recorded earlier Enter the URL in the format `adb-{workspace-id}.{n}.azuredatabricks.net`. Don't include `https://`. This is the standard workspace URL; Azure Private DNS resolves it to a private IP when front-end Private Link is configured. There's no separate `privatelink.azuredatabricks.net` URL to use.
   1. **Databricks Workspace Azure Resource ID**: Enter the workspace's full Azure resource ID you recorded earlier.
1. If your Databricks workspace storage account is private, perform this step. If it is publicly accessible, you can skip this step. 
   Under **Step 2: Internal Stage**, Use the workspace root storage account. Both values must come from the workspace's own root storage account, in the managed resource group that Azure Databricks created with the workspace. 
   Don't use another storage account you own, such as a Unity Catalog or data lake account, or an account in the workspace's own resource group. The name usually starts with `dbstorage`. 
   If you enter a different account, the route can show as ready and approved, but large query result downloads can fail, so accelerated streams fail with CHUNK_READY_ERROR.  See the tip below find the storage account. Enter both values:
   1. **Storage Account URL**: Enter the storage account URL in the format {storage-account-name}.blob.core.windows.net. Don't include https://. Azure Private DNS resolves this to a private IP when the private endpoint is configured. There's no separate privatelink URL.
   1. **Databricks Internal Stage Azure Resource ID**: Enter the storage account's full Azure resource ID you recorded earlier.
1. **Save** your configuration settings.

Salesforce starts provisioning two Azure private endpoints if you didn’t opt out of private network storage—one to the Databricks workspace front end, and one to the workspace's Databricks workspace root storage account. Data 360 creates two private network route records: one named using the route name you selected (the workspace endpoint) and one named `{route-name}_internalstage` (the storage account endpoint). Each PNR shows *Waiting for the Azure Resource ID* to be provisioned until provisioning completes. Provisioning is complete when each private network route details page shows an Azure Resource ID value. Provisioning takes about 10 minutes. The only way to get the latest status state is to click the on-screen refresh button along the top right corner of the grid.

**note:** After you create the PNR, you can edit only the name and description fields.

**tip:** To find your workspace root storage account:

1. In the Azure portal, open your Databricks workspace.
2. On the Overview page, select the **Managed Resource Group** link.
3. In that resource group, open the storage account. Its name usually starts with `dbstorage`.
4. For **Storage Account URL**, enter `{storage-account-name}.blob.core.windows.net`.
5. For **Databricks Internal Stage Azure Resource ID**, enter the full resource ID from the storage account's JSON view.

### Step 3: Authorize Endpoints and Validate the Connection
After provisioning completes, authorize the private endpoints in Azure and validate the connection.

1. Follow these steps to approve the Databricks workspace private endpoint.
   1. On the workspace private network route details page in Data 360, copy the **Azure Resource ID**.
   1. In the Azure portal, open your **Azure Databricks** workspace resource.
   1. In the left navigation, select **Networking**, and then select the **Private endpoint connections** tab.
   1. Locate the **pending connection** corresponding to the Route Name you created for Data 360. Select **Approve**.
   1. Optionally, enter a description.
1. Follow these steps to approve the Databricks internal stage private endpoint. Note that this step is only required if your Databricks workspace root storage account has public network access disabled. If your storage account allows public access, you can skip this step.
   1. In Data 360, from the **`{route-name}_internalstage` private network route details** page, copy the **Azure Resource ID** for the endpoint.
   1. In the Azure portal, open the Databricks workspace root storage account in the workspace's managed resource group.
   1. In the left navigation, select **Networking**, and then select the **Private endpoint connections** tab.
   1. Locate the pending connection corresponding to Data 360. Select **Approve**.

Each PNR changes to ready when Azure reflects the approval. This process can take up to 10 minutes.

#### Validate the Connection
Follow these steps to confirm that all Salesforce-managed private endpoints are approved and operational. Depending on your setup, you may have one or two endpoints.

1. In the Azure portal, on the Databricks workspace's Private endpoint connections page, the Salesforce connection shows **Connection state: Approved** and **Provisioning state: Succeeded**.
1. In the Azure portal, on the Databricks workspace storage account’s Private endpoint connections page (if applicable), the Salesforce connection shows **Connection state: Approved** and **Provisioning state: Succeeded**.
1. In Data 360, both PNR records show **Status: Ready**.

After both private endpoints are approved, see [Set Up a Databricks Federation Connection for Private Connect] You need to supply the **HTTP Path**. See the resource table for details.

### Step 4 (Optional): Security Hardening to Restrict Workspace Access to Private Connections
Private Connect Multicloud works whether or not your Azure Databricks workspace and Databricks workspace storage account allow public network access. In other words, you can use Private Connect without disabling public access. The steps in this section are optional security hardening for teams that want to make sure all traffic to the workspace or storage account flows exclusively over private endpoints. Plan and coordinate these changes with your Azure Databricks and data lake administrators. These changes affect every user and application, private or public, that accesses your workspace or storage account.

To enforce that all traffic to your Azure Databricks workspace flows over private endpoints, including Salesforce ones, disable public network access on the workspace.

1. In the Azure portal, open your Azure Databricks workspace resource.
1. Under **Settings**, select **Networking**.
1. Set **Public Network Access** to **Disabled**, and **Save** your changes.

After this change, only approved private endpoint connections can reach the workspace front end. Clients and users that rely on public internet access stop working. For more information, see [Configure Inbound Private Link](https://learn.microsoft.com/en-us/azure/databricks/security/network/front-end/front-end-private-connect) in the Azure Databricks documentation.

### Step 5 (Optional): Security Hardening to Restrict Databricks Workspace Storage Account Access to Private Connections
To enforce that traffic to the workspace's Databricks workspace storage account flows only over private endpoints, disable public network access on the storage account. This change affects all compute resources, users, and tools that access the storage account, not just Salesforce. Coordinate with your Azure Databricks and data lake administrators before proceeding. The workspace's compute resources need a permitted network path to reach this storage account.

1. In the Azure portal, open the workspace's Databricks workspace storage account in the managed resource group
1. Under **Security + networking**, select **Networking**.
1. Set **Public Network Access** to **Disabled**, and Save your changes.

::: note

Don't disable storage account key access on the Databricks workspace storage account. Disabling that setting causes unexpected behavior and errors in Azure Databricks. See [Recommendations for working with DBFS root](https://learn.microsoft.com/en-us/azure/databricks/dbfs/dbfs-root) in the Azure Databricks documentation.

:::

## Next Steps

This procedure created the Private Connect Integration. Your next task is to create the data stream for your data. 

- [A Query Federated Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/databricks/c360-a-create-dbx-data-fed-data-stream.md) - if you are connecting Data 360 to a Databricks SQL warehouse to query Databricks tables or views.

Instead of following the entire set of instructions, where appropriate, turn on **Use Private Network Route** and select the PNR you created using the Route Name you entered. When asked, you will need to supply the **HTTP Path**. See the [resource table](#resource-table) for details.

## Edit the PNR

After you create the Private Network Route (PNR), you can edit its name and description.

1. From the **App Launcher**, find and select **Data 360**.
2. From **Setup**, in the Quick Find box, enter **Data Cloud Setup**, and then select **Data Cloud Setup**.
3. Expand **Admin Tools**, and then select **Private Connect**.
4. Find the row for the PNR that you created, and open its details page.
5. Click **Edit**.
6. Change the available settings and save your changes.
   - **PNR Name**: Enter a different name.
   - **Description**: Enter a different description.