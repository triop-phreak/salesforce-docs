---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d9e6a89f5ee4a62eab0d068c5cf382b4667141d6fcc0eb37b3f7cd9a57549fe
title: Set Up an Azure Blob Storage Connection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/azureblob/c360-a-set-up-azure-connection.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-azure-connection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e48e16d702f8a0f77c41f17b0fee9fba7e5d03a2bc1722a694fbf3fb8ebdd04
products:
  - Data 360
---
# Set Up an Azure Blob Storage Connection

Set Up an Azure Blob Storage Connection and import objects from Azure Storage.

| User Permissions Needed                  |                                                             |
| ---------------------------------------- | ----------------------------------------------------------- |
| To create Azure Blob Storage Connection: | System Admin profile or Data Cloud Architect permission set |

Complete the prerequisites.

- Get an Azure Storage account with these key settings.
  - Public Access Level: Private
  - Provision at least one Account key
- Set up container SAS (Shared Access Signature) token. For more information, see [Create an Azure Container SAS Token](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sas-token-azure.md).

If you have restricted access to your storage service, review the [Data 360 IP Allowlist](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_ip_address_allowlist.htm&type=5) to make sure the Azure Blob Storage Connection has access to your storage service.

1.  In Data Cloud, go to **Data Cloud Setup**.

2.  Under External Configuration, select **Other Connectors**.

3.  Click **New**.

4.  Under Source, select **Microsoft Azure Blob Storage** and click **Next**.

5.  Enter a connection name, connection API name, and the authentication details.

    - SAS token: SAS token to grant secure, delegated access to resources in your Azure storage account. Refer to [Create an Azure Container SAS Token](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sas-token-azure.md). You must regenerate the SAS token before its expiration or when there's a change in the Container URL or Container Path.
    - Container URL: The URL to access the Azure storage container. You can get the Container URL from your container properties in your storage account. The sample format of a container URL is `https://<your azure storage account name>.blob.core.windows.net/<your azure storage container name>`.
    - Container Path: The folder in the container from where you want to ingest the data. Container path must end with `/`. Do not use a leading `/`. You must select a folder in the container. You can’t connect directly to the root of the container.

    ![Parameters to set up Azure Blob Storage connection](https://developer.salesforce.com/media/data-cloud-int/c360_azure_storage_setup_v2.png)

    **important:** All folders under the container are migrated to a staging environment where the objects can then be selected for import into Data 360. Data access charges can apply, so it’s recommended that the parent directory and all of its subfolders only contain essential files.

6.  To review your configuration, click **Test Connection**.

7.  Click **Save**.

Data 360 syncs data between your Azure instance and the Data 360 staging environment at an interval of 15 minutes. The sync is designed to mirror the structure of your Azure Storage container, so if objects are deleted, they’re also deleted from the staging environment. Your Data Aware Specialist can then proceed with creating data streams for any objects under the parent directory. For more information, see [Create an Azure Storage Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azure-data-streams.md).

## Next Step

- [Create an Azure Storage Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azure-data-streams.md)
