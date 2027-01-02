---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38c6352e18abb20f4261743715e9e383b7bf33501ef22ec43bfd086378f2a575
title: Set Up a Databricks File Federation Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/databricks/c360-a-set-up-databricks-file-federation-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-databricks-file-federation-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 199d8245391e7e1441ef99479e2102b77b9b97326b899e80398ae055929adfb7
products:
  - Data 360
---
# Set Up a Databricks File Federation Connection

Configure a connection between Data 360 and an AWS or Azure-hosted Databricks workspace and federate data into Data 360.

**note:** File Federation doesn't support Databricks workspaces hosted on Google Cloud Platform (GCP). To connect to Databricks on GCP, use [Query Federation](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-data-federation-dbx-connection.html).

| User Permissions Needed               |                                                             |
| ------------------------------------- | ----------------------------------------------------------- |
| To create a connection in Data Cloud: | System Admin profile or Data Cloud Architect permission set |

**Requirements**:

- **Firewall**: If the Databricks workspace is behind a network firewall, add these [Data 360 IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your access control list before configuring a connection. If the network firewall that protects the server hosting the catalog is distinct from the network firewall that protects the storage bucket, make sure that you update both. Both the Unity Catalog and the storage bucket must be publicly accessible.
- **Catalog**: The Databricks workspace must be managed by a [Unity Catalog](https://docs.databricks.com/aws/en/data-governance/unity-catalog). The Unity Catalog must be configured to generate Iceberg metadata for every Delta table, as described in [Read Delta Tables with Iceberg Clients](https://docs.databricks.com/aws/en/delta/uniform#enable-iceberg-reads-uniform). Also, you must [enable external data access to Unity Catalog](https://docs.databricks.com/aws/en/external-access/admin).

  ```
  delta.columnMapping.mode' = 'name'
  delta.enableIcebergCompatV2' = 'true'
  delta.universalFormat.enabledFormats' = 'iceberg'
  delta.minReaderVersion' = '2'
  delta.minWriterVersion' = '5'
  delta.enableDeletionVectors' = false
  ```

  Data 360 doesn't support file federation with a workspace that is managed by a Hive Metastore.

- **Storage**: If the Databricks workspace is hosted on AWS, data must be stored in an AWS S3 storage bucket. If the Databricks workspace is hosted on Azure, data must be stored in an Azure Data Lake Storage Gen2 storage container.

**Set Up Connection**

1.  In Data Cloud, go to **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  On the Source tab, select **Databricks File Federation** and click **Next**.

4.  Enter a connection name and connection API name.

5.  In the Authentication Details section, select one of these authentication types.

    - **Catalog Access Token**: Provide the personal access token for your Databricks workspace. Data 360 uses the personal access token to communicate with the Unity Catalog. See [Databricks personal access token authentication](https://docs.databricks.com/aws/en/dev-tools/auth/pat).
    - **Identity Provider Based**: Provide the External ID and Service Principal ID. See [Set Up Identity Provider Based Authentication](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-idp-federation-policy.html). For details on token behavior, see [IDP Access Token Behavior and Long-Running Job Support](#idp-access-token-behavior-and-long-running-job-support).

6.  For Storage Type, select **CATALOG_PROVIDED** if your Unity Catalog supports storage credential vending. Otherwise, select **S3** if data is stored in AWS S3 or **AZURE** if data is stored in either Azure Blob Storage or ADLS Gen2.
    If you didn't select **CATALOG_PROVIDED**, provide additional information about your storage bucket or container.

<table border="1">
    <thead>
        <tr>
            <th>Storage Type</th>
            <th>Authentication Details</th>
        </tr>
    </thead>
    <tbody>
    <tr>
        <td rowspan="2">Azure Blob Storage or Azure Data Lake Storage Gen2</td>
        <td>Storage Account Name - Provide the name of the storage account.</td>
    </tr>
    <tr>
        <td>SAS Token - SAS Token - Provide the shared access signature token that Data 360 will use to access the relevant storage container within the storage account.</td>
    </tr>
    <tr>
        <td rowspan="4">S3</td>
        <td>Bucket Name - Provide the name of the storage bucket.</td>
    </tr>
    <tr>
        <td>Access Key - Provide the access key ID for the IAM user that Data 360 will use to access the storage bucket.</td>
    </tr>
    <tr>
        <td>Secret Key - Provide the secret access key for the IAM user that Data 360 will use to access the storage bucket. </td>
    </tr>
    <tr>
        <td>AWS Region - Provide the name of the AWS region the storage bucket is hosted in. See Regions, Availability Zones, and Local Zones - Amazon Relational Database Service for the list of AWS regions.</td>
    </tr>
    </tbody>
</table>

7.  In the Connection Details section, enter the HTTPS URL of the Unity Catalog. If the Databricks workspace is hosted on AWS, the format of the URL is `https://<workspace-instance>/api/2.1/unity-catalog/iceberg-rest`. If the Databricks workspace is hosted on Azure, the format of the URL is `adb-<workspace_id>.<random_number>.azuredatabricks.net/api/2.1/unity-catalog/iceberg-rest`. The number after api corresponds to the version of the Databricks REST API. Make sure that the URL doesn't have any underscores.

8.  To review configuration, click **Test Connection**.

9.  If the test succeeds, click **Save**.

## IDP Access Token Behavior and Long-Running Job Support

When using Identity Provider Based authentication with the Databricks File Federation connector, access tokens behave in these ways.

- **Token refresh isn't supported**: Each access token is independently issued from a Salesforce-signed JWT rather than refreshed from a long-lived refresh token.
- **Token lifetime is bounded by the Salesforce IDP token**: Databricks issues an access token whose expiration matches the expiration of the Salesforce IDP JWT used to mint it. Salesforce IDP tokens are valid for 12 hours, so a newly issued Databricks access token has up to 12 hours of validity—above the 1-hour cap typical of OAuth tokens issued by Iceberg REST endpoints.
- **Long-running jobs are supported**: Because the access token lifetime significantly exceeds typical job durations, the connector is suited for batch and analytical workloads. No manual token refresh is required for jobs that complete within the token's validity window.

**Considerations**

- **Nullability**: Assume there is a delta table that has N columns some of which are defined as NOT NULL. If an SQL query copies those N columns into either a new Delta table (SELECT INTO) or an existing Delta table (INSERT INTO) where the destination Delta table's schema doesn't enforce the same nullability constraints, the Iceberg table-level metadata generated for the destination Delta table will differ from the Parquet file-level metadata generated for the underlying Parquet files. This means Data 360 will not be able to query the destination table. In other words, if data is being copied from a source Delta table into a destination Delta table, and the two tables differ with respect to nullability, inconsistencies can arise.
- **Cross-Region S3 Storage Bucket**: If your Data 360 org is not in the same region as your S3 storage bucket and your catalog does not support storage credential vending, you must ensure that the server hosting the REST catalog includes the client.region property in the LoadTableResult object.
- **Row-Level Updates**: Querying Iceberg tables that are configured to use Iceberg V2 MoR Position / Equality Deletes or Iceberg V3 Deletion Vectors is not supported.
- **Views**: Querying Iceberg views isn't supported.
- **Namespaces**: Only single-level (catalog -> database -> table) and two-level namespaces (catalog -> database -> schema -> table) are supported
- **Temporal Data Types**: The time and timestamp_ntz data types aren't supported.
- **Change Data**: Certain features in Data 360 require the ability to detect when a data lake object changes, for example, Data Actions. In order for Data 360 to construct a log of incremental changes to an external data lake object, a primary key must be specified. To use such features, leverage Iceberg’s identifier-field-ids construct to define which columns comprise a table’s primary key and make sure that your query engines (writers) respect your configuration.

## Next Step

- [Create a Databricks File Federation Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-dbx-file-fed-data-stream.md)
