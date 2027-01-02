---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a15f5701db0423f010363dfdfa0eabc1cf60268ba3a3395ee7afd874b8ac788
title: Create a Google Cloud Storage Data Stream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/gcs/c360-a-gcs-data-streams.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-data-streams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2885e6321956f7fa9d6fa32b23384f9ac46f952fd5e842722b5de6e9f9f30928
products:
  - Data 360
---
# Create a Google Cloud Storage Data Stream

Create a data stream to import objects from a Google Cloud Storage (GCS) bucket. You can experience some latency while data is transferred to the staging environment.

Before you begin:

- Make sure the GCS Connection is set up.

1.  In Data Cloud, on the Data Streams tab, click **New**.

    You can also use App Launcher, to find and select **Data Streams**.

2.  Select **Google Cloud Storage**.

3.  From the Connection dropdown, select the GCS connector that you want to use.

4.  Enter the file and source information, and click **Next**.

    | Field Label           | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
    | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
    | File Type             | Select CSV or Parquet. For more information, see [Supported File Formats and Delimiters](https://help.salesforce.com/s/articleView?id=data.c360_a_supported_file_formats.htm&type=5).                                                                                                                                                                                                                                                                                       |
    | Import From Directory | (Optional) The remaining folder path under the container that points to a file’s location. Place all source files in the specified directory. It's best to flatten your file structure, as any file in a subdirectory is ignored. **Note**: If you leave this field empty, the stream will use the parent directory (configured in the connection) as the extract/ingest path.                                                                                              |
    | File Name             | Name of the file that must be retrieved from the specified directory. The field is pre-populated with '*'. If no file is specified, the system chooses the first file found. After you create a data stream, it retrieves all files found in the directory. Wildcards are also supported, for example, you can use *abc\*.csv to indicate retrieval of all files containing “abc” in their name. Each time the stream runs, all files satisfying the wildcard are imported. |
    | Source                | A label designating the external system from where data is sourced. Multiple data streams can use the same label for the Source.                                                                                                                                                                                                                                                                                                                                            |

5.  Enter the object details. You can create a data lake object (DLO) or use an existing DLO.

    If you choose to create a DLO then refer to [Naming standards for data lake objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&type=5). If you choose to use an existing DLO then refer to [Using existing data lake object to create a data stream](https://help.salesforce.com/s/articleView?id=data.c360_a_guardrails_existing_data_lake_object.htm&type=5) and familiarize yourself with the guardrails to be considered when using an existing DLO.

6.  Select a data stream category and primary key. Add new formula fields if needed.

7.  Click **Next**.

8.  From the Data Space dropdown, select the applicable data space or the default data space.

9.  Enter the deployment details such as refresh mode, frequency.

10. Click **Deploy**.

Your data stream is created. Map your data stream to data model objects to start using your data for your GCS use cases.

**important:** All privacy or compliance requests processed in Data 360 operate only on the data within your Data 360 org. Records containing personal data in external products like GCS aren’t affected. For example, a consumer asserts their right to be forgotten and requests that you delete any copies of personal data. This consumer has records in GCS and a Data 360 profile. If you’ve enabled the GCS connector, submit deletion jobs to both GCS and Data 360.

## See Also

- [_Salesforce Help: Data Stream Settings and Refresh Modes_](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
- [Google Cloud Storage Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-connector-limitations.md)
