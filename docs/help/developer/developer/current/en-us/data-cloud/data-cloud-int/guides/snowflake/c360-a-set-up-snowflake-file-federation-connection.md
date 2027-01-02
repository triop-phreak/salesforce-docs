---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52bbd7de4537caed0b5dc698e02c5b6da0e5a32968d5b1fa0e96f601e68b7a50
title: Set Up a Snowflake File Federation Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/snowflake/c360-a-set-up-snowflake-file-federation-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-snowflake-file-federation-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5abc1dc07925c97d8b1eefbb442042f3685de4c21d8f78688fe19c7cb01ab307
products:
  - Data 360
---
# Set Up a Snowflake File Federation Connection

Configure a connection between Data 360 and an AWS- or Azure-hosted Snowflake instance and federate data in Snowflake-managed Apache Iceberg tables into Data 360. Connect through Open Catalog or Horizon Catalog.

| User Permissions Needed                                         |                                                             |
| --------------------------------------------------------------- | ----------------------------------------------------------- |
| To create a Snowflake Data Federation connection in Data Cloud. | System Admin profile or Data Cloud Architect permission set |

**Requirements**:

Before you configure the connection, review these network, catalog, and storage requirements.

- **Firewall**: If the Snowflake instance is behind a network firewall, add these [Data 360 IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your access control list. If different network firewalls protect the server hosting the Open Catalog or Horizon Catalog instance and the storage bucket, update both. Make sure that both the catalog instance and the storage bucket are accessible to Data 360.

  **note:** Data 360 doesn't support connecting over AWS PrivateLink or Azure Private Link. However, if the AWS S3 bucket is in the same AWS region as the Data 360 tenant, and a VPC gateway endpoint is provisioned for the bucket, then Data 360 can transparently use AWS PrivateLink to connect to the bucket.

- **Catalog**: Manage every table that you need to access in Data 360 with one of these catalogs.
  - [Open Catalog](https://other-docs.snowflake.com/en/opencatalog/overview): To let Data 360 connect to Open Catalog, configure a [custom client application in Snowflake](https://docs.snowflake.com/en/user-guide/oauth-custom) and record the client ID and client secret that Snowflake generates. Or, create a [programmatic access token](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens).
  - [Horizon Catalog](https://docs.snowflake.com/en/user-guide/tables-iceberg-access-using-external-query-engine-snowflake-horizon): To let Data 360 connect to Horizon Catalog, create a [programmatic access token](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens).
- **Storage**: Based on where the Snowflake instance is hosted, there are two options to store data. The files must be organized as Apache Iceberg V1 or V2 tables managed by Open Catalog or Horizon Catalog.
  - If the Snowflake instance is hosted on AWS, store data as Apache Parquet files in an AWS S3 storage bucket. Organize the files as copy-on-write Apache Iceberg tables.
  - If the Snowflake instance is hosted on Azure, store data as Apache Parquet files in an Azure Blob Storage container or an Azure Data Lake Storage Gen2 storage container.
- **Credential Vending**: If you use Open Catalog, [enable storage credential vending in Open Catalog](https://docs.snowflake.com/user-guide/opencatalog/enable-credential-vending-external-catalog). This security best practice is required because Data 360 doesn't support long-lived storage credentials. Horizon Catalog enables storage credential vending by default.
- **Apache Iceberg Tables**: To create Apache Iceberg tables managed by Open Catalog, or to express Snowflake native tables as Apache Iceberg V1 tables managed by Open Catalog, see [CREATE ICEBERG TABLE (Iceberg REST catalog)](https://docs.snowflake.com/en/sql-reference/sql/create-iceberg-table-rest). To sync metadata for Snowflake-managed Apache Iceberg V1 tables with Open Catalog, see [Sync a Snowflake-Managed Table with Snowflake Open Catalog](https://docs.snowflake.com/en/user-guide/tables-iceberg-open-catalog-sync). To create Apache Iceberg tables managed by Horizon Catalog, see [CREATE ICEBERG TABLE (Snowflake as the Iceberg Catalog)](https://docs.snowflake.com/en/sql-reference/sql/create-iceberg-table-snowflake).

**Set Up the Connection**

1.  In Data 360, click **Setup** and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  On the Source tab, select **Snowflake File Federation** and click **Next**.

4.  Enter the connection name and connection API name.

5.  Select an authentication method.

    - To connect to Open Catalog, select **Client ID/Client Secret**, and enter the client ID and client secret generated by Snowflake when you register Data 360 as a client. Data 360 uses this information to connect to Open Catalog, which provides short-lived storage credentials at runtime.
    - To connect to Horizon Catalog, select **Programmatic Access Token**, and enter the token that you created. In **Scope**, enter the role of the user that the programmatic access token is associated with.

6.  In the Connection Details section, enter the HTTPS URL of the Open Catalog or Horizon Catalog instance. The format for the URL is _https://<account_identifier>.snowflakecomputing.com/polaris/api/catalog_.


    **note:** Make sure that the URL doesn't have any underscores ("\_").

7.  If you connect to Open Catalog, enter the name of the Snowflake warehouse. If you connect to Horizon Catalog, enter the name of the Snowflake database.

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

Keep these behaviors in mind when you set up a Snowflake File Federation connection.

**Storage Considerations**

- **Cross-Region S3 Storage Bucket**: If your Data 360 org and S3 storage bucket are in different regions, and your catalog uses storage credential vending (you don’t provide storage-related information during setup), the REST catalog server must include the client.region property in the LoadTableResult object.
- **S3 Storage Bucket Name**: Do not include periods (“.”) in the AWS S3 bucket name. Such buckets can only be accessed through path-style addressing, which AWS has marked for deprecation. Only buckets accessible via virtual host-style addressing with SSL are supported.
- **Azure Storage**: If you store data in Azure, ensure that all file paths (for JSON metadata, Avro manifest list, Avro manifest, and Parquet data files) included in the LoadTableResult object use either the abfs or abfss protocols. Avoid using the wasb or wasbs protocols as they are officially deprecated by Microsoft.

```
    Valid Metadata JSON File Path

    abfss://<container>@<account>.dfs.core.windows.net/<table>/metadata/<metadata-file>.metadata.json

    Invalid Metadata JSON File Path

    wasbs://<container>@<account>.blob.core.windows.net/<table>/metadata/<metadata-file>.metadata.json

```

**Other Considerations**

- **Views**: Querying Iceberg views is not supported.
- **Row-Level Updates**: Querying Iceberg tables that are configured to use Iceberg V2 MoR Position or Equality Deletes, or Iceberg V3 Deletion Vectors is not supported.
- **Namespaces**: Only single-level (catalog -> database -> table) and two-level namespaces (catalog -> database -> schema -> table) are supported.
  When you configure a data stream, the Database dropdown displays the names of all top-level namespaces, and the Schema dropdown displays the names of all secondary namespaces registered under the selected top-level namespace. If there are no namespaces registered under the selected top-level namespace, the Schema picklist will be empty.
- **Temporal Data Types**: The time and timestamp_ntz data types aren't supported.
- **Change Data**: Some Data 360 features, such as data actions, require a change data feed to detect when a data lake object changes. A change data feed is a log of incremental changes to an external data lake object. To build one, the catalog must define a primary key for the source Iceberg table with the identifier-field-ids construct, and must give Data 360 access to the parent snapshot of the table. Open Catalog and Horizon Catalog don't currently support this, so these features aren't available for Snowflake File Federation data streams.

## Next Step

- [Create a Snowflake File Federation Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-snowflake-file-fed-data-stream.md)
