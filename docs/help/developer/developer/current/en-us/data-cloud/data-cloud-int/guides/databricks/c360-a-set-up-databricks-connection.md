---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd2073091bfced0dc23e581541c4e63848a64a58cfdb2b8351b2aff4b4a25a19
title: Set Up a Databricks Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/databricks/c360-a-set-up-databricks-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-databricks-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a68142e581c3b4989d5c027f8cccaa2706c53c75f47d1ea504c937c369c29f15
products:
  - Data 360
---
# Set Up a Databricks Connection

Set up the AWS or Azure hosted Databricks connection to start the batch ingestion of data into Data 360.

**note:** Batch ingestion doesn't support Databricks workspaces hosted on Google Cloud Platform (GCP). To connect to Databricks on GCP, use [Query Federation](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-data-federation-dbx-connection.html).

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- Verify your admin has enabled firewalls on the system you want Data 360 to connect to by including these [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your allowlists.

**note:** ClientID/ClientSecret authentication is only supported using Azure Databricks-managed [Service Principals](https://learn.microsoft.com/en-us/azure/databricks/admin/users-groups/service-principals#databricks-and-microsoft-entra-id-service-principals). Microsoft Entra ID-managed principals are not supported.

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  Click **New**.

4.  On the Source tab, select **Databricks** and click **Next**.

5.  Enter a connection name, connection API name, and provide the authentication and connection details.

6.  Choose from the two Authentication Methods.

    - Select Username & Password.
      Contact your Databricks admin to obtain the Databricks username and password.

    - Select Client ID & Client Secret.
      Contact your Databricks admin to obtain the Databricks client ID and client secret.

7.  Enter the Connection URL.

    This is the server hostname of the SQL warehouse along with the port number. For example: adb-8903155206260665.5.azuredatabricks.net:443.

8.  Enter the HTTP Path.

    This is the HTTP path value of the SQL warehouse in Databricks.

9.  To review your configuration, click **Test Connection**.

10. Click **Save**.

After the connector details are accepted, the connection is created and listed under Connectors. You can now create data streams.

## Next Step

- [Create a Databricks Ingest Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-databricks-data-stream.md)
