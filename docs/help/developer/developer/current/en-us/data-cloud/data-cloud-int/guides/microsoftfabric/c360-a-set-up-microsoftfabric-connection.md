---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e589e203edf1af76c2e915cbedca9a2a6290d23cbacc92776640c53dd03b35d
title: Set Up a Microsoft Fabric Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/microsoftfabric/c360-a-set-up-microsoftfabric-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-microsoftfabric-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee2f5c2ef6a9113de494443190a6abc7e8eb87717a3d9ab719988c92608ad070
products:
  - Data 360
---
# Set Up a Microsoft Fabric Connection

Set up the Microsoft Fabric connection to start the flow of data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Microsoft Fabric** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  For Username and Password, enter the Microsoft Entra (formerly Active Directory) credentials authorized to access the Microsoft Fabric workspace and SQL endpoint.

7.  For Connection URL, enter the Microsoft Fabric SQL endpoint URL for the warehouse or lakehouse you want to connect to.

    The MS Fabric SQL endpoint follows this format: {workspace-name}.datawarehouse.fabric.microsoft.com

    The MS Fabric Lakehouse SQL endpoint follows this format: {workspace-name}.lakehouse.fabric.microsoft.com

8.  For Schema, enter the schema name within the warehouse or lakehouse.

9.  For Database, enter the warehouse or lakehouse name that contains the schema.

10. To review your configuration, click **Test Connection**.

11. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Microsoft Fabric Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-microsoftfabric-data-stream.md)
