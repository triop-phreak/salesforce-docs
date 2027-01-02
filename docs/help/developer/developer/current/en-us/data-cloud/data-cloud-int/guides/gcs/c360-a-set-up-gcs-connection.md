---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2b1c8b290212774a25b9b144bc0bd3edd2dcd33a9ec73afa215fd8218dafe51
title: Set Up a Google Cloud Storage Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/gcs/c360-a-set-up-gcs-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-gcs-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67f08df0de1abd75bfd877a466f28aa7fe533cec1bbab88331050665cbe9819d
products:
  - Data 360
---
# Set Up a Google Cloud Storage Connection

After you create your Data 360 instance, you can set up a Google Cloud Storage (GCS) connection. The GCS connector is bidirectional: set up a source connection to ingest data into Data 360, or set up a target connection to activate data from Data 360 to your GCS bucket. You can create up to five GCS connections. A connection is defined as the unique combination of the bucket name and parent directory.

| User Permissions Needed |                                                             |
| ----------------------- | ----------------------------------------------------------- |
| To create a connection: | System Admin profile or Data Cloud Architect permission set |

Before you begin:

- [Prepare Your Google Cloud Storage Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-prerequisites.md), which includes creating a bucket and folder, generating interoperability (HMAC) keys, and assigning the service account roles required for your connection type
- Review the [IP addresses](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure that the GCS connection has the necessary access

## Set Up a Source Connection

Set up a source connection to ingest data from your GCS bucket into Data 360.

1.  In Data Cloud, go to Data Cloud Setup.

2.  Under Configuration, select **Other Connectors**.

3.  Click **New**.

4.  Under Source, select **Google Cloud Storage** and click **Next**.

5.  Enter a connection name and connection API name.

6.  Enter the connection details.

    | Field Label | Description                                                          |
    | ----------- | -------------------------------------------------------------------- |
    | Access Key  | Programmatic username for API access to Google Cloud Storage bucket. |
    | Secret Key  | Programmatic password for API access to Google Cloud Storage bucket. |

7.  Enter the authentication details.

    All folders under the parent directory are migrated to a staging environment where you can select the objects to import into Data 360. Because data access charges can apply, it’s recommended that the parent directory and its subfolders contain only essential files.

    | Field Label      | Description                                                                                               |
    | ---------------- | --------------------------------------------------------------------------------------------------------- |
    | Bucket Name      | Specific public cloud storage resource in Google Cloud Service.                                           |
    | Parent Directory | Parent folder that corresponds to the GCS bucket. The root directory can’t serve as the parent directory. |

8.  To review your configuration, click **Test Connection**.

9.  Click **Save**.

After the connection details are accepted, Data 360 begins syncing data between your GCS instance and the Data 360 staging environment. The sync is designed to mirror the structure of your GCS bucket, so if objects are deleted, they’re also deleted from the staging environment. Your Data Aware Specialist can then create data streams for any objects under the parent directory.

Expect some latency for the initial sync. After the Day 0 load, incremental sync tasks run hourly.

## Set Up a Target Connection

Set up a target connection to activate data from Data 360 to your GCS bucket.

1.  In Data Cloud, go to Data Cloud Setup.

2.  Under Configuration, select **Other Connectors**.

3.  Click **New**.

4.  Select **Google Cloud Storage** as the data source.

5.  Select the **Target** tab.

6.  Enter the connection details.

    | Field Label         | Description                                                          |
    | ------------------- | -------------------------------------------------------------------- |
    | Connection Name     | A unique name for the connection.                                    |
    | Connection API Name | API name for the connection.                                         |
    | Bucket Name         | Name of your Google Cloud Storage bucket.                            |
    | Secret Key          | HMAC secret key of the service account.                              |
    | Access Key          | HMAC access key of the service account.                              |
    | Parent Directory    | Folder name, including a trailing slash. For example, `data cloud/`. |

7.  To verify connectivity, click **Test Connection**.

    This test verifies the credentials and bucket access, but it doesn’t verify the folder path.

8.  If the test succeeds, click **Save**.

## Create an Activation Target

After you set up a target connection, create an activation target so that you can send data from Data 360 to GCS.

1.  In Data 360, go to the Activation Target tab and click **New**.

2.  Select the Google Cloud Storage connection that you configured.

3.  Enter a name for the activation target.

    The Bucket Name and Parent Directory fields auto-populate from the connection.

4.  Click **Next**, configure the settings based on your use case, and click **Save**.

You can now attach this activation target to an activation to begin sending data to GCS.

## Next steps

[Create a Google Cloud Storage Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-data-streams.html)

## Next Step

- [Create a Google Cloud Storage Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-data-streams.md)
