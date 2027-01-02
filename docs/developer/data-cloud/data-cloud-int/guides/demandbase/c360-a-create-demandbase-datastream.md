---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2840768932df64df0208b8083f2f22ed30da8cf9f0d7cddb092aa1f65641b685
title: Create a Demandbase Data Stream Manually
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/demandbase/c360-a-create-demandbase-datastream.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-demandbase-datastream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a8f43ae1ee75db2db9ba4cbedc0f6a17846adb88e0c3b7ceccc4663b020263b
products:
  - Data 360
---
# Create a Demandbase Data Stream Manually

After you set up a Demandbase connection, you can create a data stream to start the flow of data from your Demandbase source to Data 360. Using the Demandbase Data Kit to configure the data stream is recommended, but not required.

Before creating a data stream, make sure that an SFTP connection is set up. See [Set Up an SFTP Connection](https://help.salesforce.com/s/articleView?id=c360_a_set_up_sftp_connection.htm&type=5).

1. In Data Cloud, on the Data Streams tab, click **New**.  
   You can also use App Launcher to find and select Data Streams.
2. Select **Demandbase**, and click **Next**.
3. Choose from the available Demandbase connections.
4. Enter the file details.

| Field                 | Description                                                                                                                                                                                                                                                                                      |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Import from Directory | (Optional) Remaining folder path under the parent directory that points to a file’s specific location. **Note**: If you leave this field empty, the stream will use the parent directory (configured in the connection) as the extract/ingest path.                                              |
| File Name             | To retrieve all the CSV files, select \*.csv as the file name. The file name supports wildcards and CSV file formats. For example, you can use abc.csv to retrieve all file names containing “abc.” Each time the stream runs, all files that match the name, including wildcards, are imported. |
| Source                | The external system where data is sourced. Multiple data streams can have the same source.                                                                                                                                                                                                       |

5. Click **Next**.
6. Create a data lake object (DLO), or use an existing DLO.  
   If you’re creating a DLO, see [Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&type=5). If you’re using an existing DLO, see [Using an Existing Data Lake Object to Create a Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_guardrails_existing_data_lake_object.htm&type=5).
7. If you’re creating a DLO, edit the fields identified in the table.

| Field                        | Description                                                                                                                                                                                                                                                                                         |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Category                     | Identify the type of data in the data stream. If you’re creating a company or contact data stream, select **Profile**. If you’re creating an intent data stream, select **Engagement**. In the Event Time Field, select **start_date**. If you’re creating any other data stream, select **Other**. |
| Primary Key                  | To identify a record, select record_id.                                                                                                                                                                                                                                                             |
| Record Modified Field        | If data is received out of order, the system uses the record modified field as a reference point to decide whether to update the record. The record with the most up-to-date timestamp is loaded.                                                                                                   |
| Organization Unit Identifier | Select the business unit to use for a record’s data lineage.                                                                                                                                                                                                                                        |

8. Enter a DLO label, API name, and object details.
9. (Optional) Add formula fields.
10. Click **Next**.
11. Select **Full Refresh** as the Refresh Mode.
12. Enter the deployment details, and click **Deploy**.

## See Also

- [Salesforce Help: Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&type=5)
