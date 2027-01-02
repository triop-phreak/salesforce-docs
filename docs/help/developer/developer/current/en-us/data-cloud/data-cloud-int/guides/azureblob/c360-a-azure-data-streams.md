---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceb5efa3f36b82e9b38d81eb3bae4b7b33e05a1c5e7a1995c3fece02d2a85ed8
title: Create an Azure Storage Data Stream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/azureblob/c360-a-azure-data-streams.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-azure-data-streams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5939563f01611f88dc302d2dcbc002a21fb6a33d08dcff2ba894f0e7e336da1c
products:
  - Data 360
---
# Create an Azure Storage Data Stream

Create a data stream and import objects from Azure Storage. There can be some latency between creating your data stream and object data availability in Data 360 while data is transferred to the staging environment. The data stream detects the schema from your source file and displays the appropriate Data 360 data type.

Complete these prerequisites:

- Make sure the Azure Blob Storage Connection is set up. For more information, see [See Set Up an Azure Connection](https://help.salesforce.com/s/articleView?id=c360_a_set_up_azure_connection.htm&type=5).

1.  In Data Cloud, go to the **Data Streams** tab and click **New**.

    You can also use App Launcher to find and select **Data Streams**.

2.  Select **Microsoft Azure Blob Storage**.

3.  Select the applicable connector from the **Connection** dropdown.

4.  Complete file and source details.

    | Field Label           | Description                                                                                                                                                                                                                                                                                                                                                                    |
    | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
    | File Type             | Select CSV or Parquet. For more information, see [Supported File Formats and Delimiters](https://help.salesforce.com/s/articleView?id=data.c360_a_supported_file_formats.htm&type=5).                                                                                                                                                                                          |
    | Import From Directory | (Optional) The remaining folder path under the container that points to a file’s location. Place all source files in the specified directory. It's best to flatten your file structure, as any file in a subdirectory is ignored. **Note**: If you leave this field empty, the stream will use the parent directory (configured in the connection) as the extract/ingest path. |
    | File Name             | Name of the file that must be retrieved from the specified folder. The field is pre-populated with '\*'. If no file is specified, the system chooses the first file found. After you create a data stream, it retrieves all files found in the directory.                                                                                                                      |
    | Source                | A label designating the external system from where data is sourced. Multiple data streams can use the same label for the Source.                                                                                                                                                                                                                                               |

5.  Complete Object Details. You can create a data lake object (DLO) or choose to use an existing DLO.

    If you choose to create a DLO then refer to [Naming standards for data lake objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&type=5). If you choose to use an existing DLO then refer to [Using existing data lake object to create a data stream](https://help.salesforce.com/s/articleView?id=data.c360_a_guardrails_existing_data_lake_object.htm&type=5) and familiarize yourself with the guardrails to be considered when using an existing DLO.

6.  Select a data stream category and primary key. Add new formula fields if needed.

7.  From the Data Space dropdown, select the applicable data space or the default data space.

8.  Fill in deployment details and click **Deploy**.

Your data stream is created. Map your data stream to data model objects and start using your data for your Azure Storage use cases.

**important:** Any privacy or compliance requests processed in Data 360 only operate on the data within your Data 360 org. Records containing personal data in external products like Azure Storage aren’t affected. For example, a consumer asserts their right to be forgotten and requests that you delete any copies of personal data. This consumer has records in Azure Storage and a Data 360 profile. If you’ve enabled the Azure Storage Service Connector, you must submit deletion jobs to both Azure Storage and Data 360.

## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
