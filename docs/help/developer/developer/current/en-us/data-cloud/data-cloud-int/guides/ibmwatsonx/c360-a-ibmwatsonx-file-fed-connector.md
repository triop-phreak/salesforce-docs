---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8f1cfb7c5d26bbbea7c757ffe22534fe9f7619403f92540085585d18495318b
title: Set Up an IBM watsonx.data Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/ibmwatsonx/c360-a-ibmwatsonx-file-fed-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ibmwatsonx-file-fed-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 803e381d3279fe53ce10eb205e1131a0fe6194f180326f168b31d043416cea37
products:
  - Data 360
---
# Set Up an IBM watsonx.data Connection

Configure a connection between Data 360 and IBM watsonx.data, and federate data into Data 360.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

**Prerequisites**:

- **Firewall**: If the watsonx.data instance is behind a network firewall, add these [Data 360 IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to your access control list before configuring a connection. Both the watsonx.data catalog and the storage bucket must be publicly accessible. Connecting over AWS PrivateLink or Azure Private Link is not supported unless data is stored in an AWS S3 bucket, and the AWS S3 bucket is in the same AWS region as the Data 360 tenant.
  **note:** If separate firewalls protect the watsonx.data metadata catalog server and the storage bucket, update both.
- **Catalog**: The watsonx.data instance must be managed by a metadata catalog that implements the Apache Iceberg REST OpenAPI specification. See [Unity Catalog REST API and Iceberg Catalog REST API](https://cloud.ibm.com/docs/watsonxdata?topic=watsonxdata-unity_iceberg_api).
- **Storage**: Regardless of where the watsonx.data catalog server is hosted (for example, IBM Cloud), the data must be formatted as Apache Parquet files and organized as Apache Iceberg tables. These tables must be stored in one of the following: an AWS S3 bucket, an Azure Data Lake Storage Gen2 container, or an Azure Blob Storage container. Federating data from the IBM Cloud Object Storage isn't supported.

**Set Up Connection**

1.  In Data Cloud, click **Setup**, and select **Data Cloud Setup**.

2.  Under External Integrations, select **Other Connectors**.

3.  On the Source tab, select **IBM watsonx.data** and click **Next**.

4.  Enter a connection name, connection API name.

5.  In the Authentication Details section, select **CATALOG_PROVIDED** if your REST Catalog supports storage credential vending. Otherwise, select **S3** if data is stored in AWS S3 and **AZURE** if data is stored in either Azure Blob Storage or ADLS Gen2.

    - **watsonx.data Catalog**: In IBM Cloud IAM, generate an API key, and use the API key to generate an OAuth 2.0 access token. The maximum TTL of this token is 60 minutes. See [Managing user API keys](https://cloud.ibm.com/docs/account?topic=account-userapikey&interface=ui).


        ```
        curl -X POST "https://iam.cloud.ibm.com/identity/token" --header 'Content-Type: application/x-www-form-urlencoded' --header 'Accept: application/json' --data-urlencode 'grant_type=urn:ibm:params:oauth:grant-type:apikey' --data-urlencode 'apikey={apiKey}'

        ```


    - **Storage Bucket**: If you did not select **CATALOG_PROVIDED**, Data 360 requires additional information about your storage bucket or container. Currently, watsonx.data’s metadata catalog doesn't support storage credential vending for AWS S3 and Azure Storage.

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
            <td rowspan="4">AWS S3</td>
            <td>Bucket Name - Provide the name of the storage bucket.</td>
        </tr>
        <tr>
            <td>Access Key ID - Provide the access key ID for the IAM user that Data 360 will use to access the storage bucket. </td>
        </tr>
        <tr>
            <td>Secret Access Key - Provide the secret access key for the IAM user that Data 360 will use to access the storage bucket. </td>
        </tr>
        <tr>
            <td>AWS Region - Provide the name of the AWS region the storage bucket is hosted in. See Regions, Availability Zones, and Local Zones - Amazon Relational Database Service for the list of AWS regions.</td>
        </tr>
        </tbody>
    </table>

6.  In the Connection Details section, enter the publicly-accessible HTTPS URL of the watsonx.data catalog.

    1.  In IBM Cloud, from the left navigation menu, select **watsonx.data**.
    2.  Launch watsonx.data
    3.  Select **Infrastructure Manager** in the left navigation menu.
    4.  Select the appropriate metadata catalog and record both the Metastore REST endpoint and the name of the catalog.
    5.  Prepend _https://_ to the endpoint.
    6.  Append _/mds/iceberg_ to the endpoint.

7.  In the warehouse parameter, enter the name of the catalog.
8.  If the test succeeds, click **Save**.

**Considerations**

- **Row-Level Updates**: Querying Iceberg tables that are configured to use Iceberg V2 MoR Position Equality Deletes or Iceberg V3 Deletion Vectors isn't supported. To express a merge-on-read table as a copy-on-write table, see [Submitting Spark Jobs for MoR to CoW Conversion](https://www.ibm.com/docs/en/watsonxdata/standard/2.2.x?topic=engine-submitting-spark-jobs-mor-cow-conversion).
- **Views**: Querying Iceberg views isn't supported.
- **Namespaces**: Only single-level (catalog -> database -> table) and two-level namespaces (catalog -> database -> schema -> table) are supported.
- **Temporal Data Types**: The time and timestamp_ntz data types aren't supported.
- **Cross-Region S3 Storage Bucket**: If your Data 360 org is not in the same region as your S3 storage bucket and your catalog does not support storage credential vending, make sure that the server hosting the REST catalog includes the client.region property in the LoadTableResult object. See, [Iceberg open API](https://github.com/apache/iceberg/blob/main/open-api/rest-catalog-open-api.yaml?ref=chaosgenius.io#L3273). If you use AWS S3, the S3 bucket’s name must not contain a period. Such buckets can only be accessed via path-style addressing, which AWS has marked for deprecation. Only buckets that can be accessed via virtual host-style addressing with SSL are supported. See [Virtual hosting of general purpose buckets - Amazon Simple Storage Service](https://docs.aws.amazon.com/AmazonS3/latest/userguide/VirtualHosting.html#path-style-access).
- **Change Data**: Certain features in Data 360 require the ability to detect when a data lake object changes (example, data actions). In order for Data 360 to construct a change data feed, that is, a log of incremental changes to an external data lake object, a primary key must be specified. To use such features, leverage Iceberg’s identifier-field-ids construct to define which columns comprise a table’s primary key and ensure that your query engines (writers) respect your configuration.
- **Governance**: See [Access management and governance in watsonx.data](https://cloud.ibm.com/docs/watsonxdata?topic=watsonxdata-access_mgt).

## Next Step

- [Create an IBM watsonx.data Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-watsonx-data-stream.md)
