---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f50fcbf1dc1291b230b3e495a9da9c1a865920bad27b22512a5950b9a6b0d65
title: Set Up a Microsoft Fabric OneLake File Federation Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftfabriconelake/c360-a-set-up-microsoftfabriconelake-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftfabriconelake-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92e3b32a4030ee28fcea959a5193db114a62dca3b18fbc89c677fbfb274ad9b8
products:
  - Data 360
---
# Set Up a Microsoft Fabric OneLake File Federation Connection

Connect Data 360 to a Microsoft Fabric lakehouse item to federate data stored in OneLake. Register Data 360 as an application in Microsoft Entra ID, grant it access to your workspace or lakehouse items, and then enter the application and Fabric IDs in Data 360.

| User Permissions Needed         |                                                           |
| ------------------------------- | --------------------------------------------------------- |
| To create a OneLake connection: | System Admin profile or Data 360 Architect permission set |

**Before You Begin**

You must complete these setup tasks before creating the connection in Data 360:

- **Foundational Objects**: Understand how objects are managed in OneLake. A tenant is effectively a single instance of Microsoft Fabric. You can create multiple workspaces within a tenant and multiple items within a workspace.

  - **Tenant**: In your tenant's Admin Portal, first go to **Settings** > **Admin Portal** > **Tenant Settings** > **OneLake Settings** and enable **Users can access data stored in OneLake with apps external to Fabric**. Then, go to **Tenant Settings** > **Developer Settings** and enable **Service principals can call Fabric public APIs**.
  - **Lakehouse Item**: Data 360 can only query data in lakehouse items. To create a lakehouse item, see [Create a lakehouse in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/data-engineering/create-lakehouse). If you haven't created a workspace yet, first see [Create a workspace - Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/fundamentals/create-workspaces).

- **Firewall**: Both the catalog and storage endpoints must be accessible to Data 360's IP addresses. Add these [Data 360 IP Addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlist before creating a connection. Connecting to private endpoints isn't supported.

  - **Workspace Inbound Protection**: Because of a Microsoft Fabric limitation, OneLake table access doesn't work when workspace inbound access protection is on. This limitation includes private links and the **Allow connections from selected networks and workspace-level private links** setting. Requests for table details must go through the public network, so they fail when inbound protection is on, even if listing tables succeeds. Allowlisting Data 360 IP addresses doesn't bypass this limitation. In your workspace settings, go to **Inbound Networking**, and select **Allow all connections to this workspace**. See [Use Iceberg Tables with OneLake](https://learn.microsoft.com/en-us/fabric/onelake/onelake-iceberg-tables) and [About Workspace IP Firewall Rules](https://learn.microsoft.com/en-us/fabric/security/security-workspace-level-firewall-overview).

- **Authentication**: In Azure Portal, go to **Microsoft Entra ID** > **App Registrations** > **New Registration**, and register Data 360 as an application. Inside the newly registered application, go to **Certificates & Secrets** > **New Client Secret**. Record the client ID and client secret immediately, because the client secret isn't available after you close the tab.
  - **Workspace-Level Access**: To give Data 360 access to all lakehouse items in a workspace, grant the registered application access to the workspace by navigating to **Manage Access** > **Add People or Groups** and assigning it the **Contributor** role.
  - **Lakehouse Item-Level Access**: To give Data 360 access to only select lakehouse items, click each lakehouse item, go to **Manage Permissions** > **Direct Access** > **Add User**, and grant it the **Read** and **ReadAll** permissions.

**Set Up the Connector**

1. In Data 360, click **Setup**, and select **Data Cloud Setup**.

2. Under External Integrations, select **Other Connectors**.

3. Click **New**.

4. On the Source tab, select **Microsoft Fabric OneLake** and click **Next**.

5. Enter a name for the connection.

6. In **Client ID**, enter the ID of the application you registered in Microsoft Entra ID to represent Data 360. If you didn't record the application ID, navigate to **Azure Portal** > **Entra ID** > **App Registrations** > **{YOUR_APPLICATION}** > **Overview** > **Application ID**.

7. In **Client Secret**, enter the secret you recorded during authentication setup. If you didn't record the secret, create a new application in Microsoft Entra ID.

8. In **Tenant ID**, enter the ID of the tenant that Data 360 should connect to. Use one of these steps to find the tenant ID.

   - Go to **Azure Portal** > **Entra ID** > **Overview** > **Tenant ID**.
   - Go to **Fabric** > **Help & Support** > **About Fabric**, and extract the tenant ID from the URL: `https://app.fabric.microsoft.com/groups/...?ctid=<TENANT_ID>`.

9. In **Workspace ID**, enter the ID of the workspace Data 360 should connect to. Use one of these steps to find the workspace ID.

   - Go to the workspace in Fabric, and extract the workspace ID from the URL: `https://app.fabric.microsoft.com/groups/<WORKSPACE_ID>`
   - Programmatically retrieve the workspace ID by making a GET request to `https://api.fabric.microsoft.com/v1/workspaces`.

10. In **Item ID**, enter the ID of the lakehouse item that Data 360 should connect to. Use one of these steps to find the lakehouse ID.

    - Go to the lakehouse item in Fabric, and extract the item ID from the URL: `https://app.fabric.microsoft.com/.../lakehouses/<ITEM_ID>`
    - Programmatically retrieve the item ID by making a GET request to `https://api.fabric.microsoft.com/v1/workspaces/<WORKSPACE_ID>/items?type=Lakehouse`.

11. In **Catalog URL**, enter one of these values.

    - The default, global OneLake Apache Iceberg REST endpoint: `https://onelake.dfs.fabric.microsoft.com/iceberg`
    - The region-specific endpoint: `https://<REGION>-api.onelake.dfs.fabric.microsoft.com/iceberg`.

12. To review your configuration, click **Test Connection**.

13. Click **Save**.

**Storage Considerations**

- **Delta Tables**: Data must be stored as Apache Iceberg-compatible Delta tables in Apache Parquet format. Native Apache Iceberg tables, external tables, and Delta tables using deletion vectors aren't supported.

**Other Considerations**

- **Row-Level Updates**: Querying Iceberg tables configured to use Iceberg V2 MoR Position / Equality Deletes or Iceberg V3 Deletion Vectors isn't supported.
- **Views**: Querying Iceberg views isn't supported.
- **Namespaces**: Up to two levels of nesting are supported: `catalog -> namespace -> table` or `catalog -> namespace -> namespace -> table`. When configuring a data stream, the **Database** picklist displays the names of all top-level namespaces, and the **Schema** picklist displays secondary namespaces registered under the selected top-level namespace. If no secondary namespaces exist, the **Schema** picklist is empty.
- **Temporal Data Types**: The `time` and `timestamp_ntz` data types aren't supported.
- **Change Data**: Certain features in Data 360 require detecting when a data lake object changes (for example, data actions). For Data 360 to construct a change data feed—a log of incremental changes to an external data lake object—a primary key must be specified. To use such features, leverage Iceberg's `identifier-field-ids` construct to define which columns comprise a table's primary key and ensure that your query engines (writers) respect your configuration. Currently, this isn't possible for Microsoft Fabric OneLake Delta tables.

## Next Step

- [Create a Microsoft Fabric OneLake File Federation Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-microsoftfabriconelake-data-stream.md)
