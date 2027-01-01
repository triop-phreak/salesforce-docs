---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5aadea46bafef1a6301301699ccb1b28fcda4cc34f96f789c70bb2dedf409cd7
title: Data Streams in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a9bae31309921ecd0c281eaa82d5a7ae9aa39a6d1072464aca9067abb69abe7
description: Data streams are the connections and associated data ingested into Data 360.
products:
  - Data 360
release: "264"
---
# Data Streams in Data 360

Data streams are the connections and associated data ingested into Data 360.

Navigate, edit, and review data stream schedules in this help section. Review the [Data Sources in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connectors.htm&release=264.0.0&type=5 "Data sources are ingested into or connected to Data 360 in different ways with specific requirements and steps that an admin configures before creating a data stream.") section to know about data streams supported in Data 360 and the steps to create the data streams.

- **[Billing Considerations for Data Ingestion](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_ingestion.htm&release=264.0.0&type=5)**  
    Data Ingestion uses Data 360 to ingest data from external sources. Use of Data Ingestion impacts the consumption of credits in these usage types.
- **[Data Streams Tab Navigation](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams_tab.htm&release=264.0.0&type=5)**  
    On the Data 360 Data Streams tab, you can view all existing data streams, including the data streams you own. You can also create a data stream.
- **[Data Stream Schedule in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_schedule.htm&release=264.0.0&type=5)**  
    Data streams can operate on different refresh schedules. Learn more about how and when these data streams update.
- **[Data Stream Settings and Refresh Modes](https://help.salesforce.com/s/articleView?id=data.c360_a_data_stream_edit_settings.htm&release=264.0.0&type=5)**  
    With data streams, you can schedule or run jobs to ingest data from a source system. These jobs pull data from the source system into the connected data stream. The method and frequency options for data ingestion depends on the type of connector. Use the data stream settings to create or change the execution parameters of a data stream.
- **[Data Lake Object Naming Standards](https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_object_naming.htm&release=264.0.0&type=5)**  
    Use these naming guidelines for data lake objects.
- **[Record Modified Field](https://help.salesforce.com/s/articleView?id=data.c360_a_record_modified_field.htm&release=264.0.0&type=5)**  
    The record modified field is set when defining the source object during setup in Data 360.
- **[Create a Data Stream from a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_install_package_kit.htm&release=264.0.0&type=5)**  
    When you create a data stream from a data kit in your target org, the data model objects are available automatically. When adding a data model to a data kit, a custom data model is added as is. If you’re adding a standard data model, only the custom mappings and custom fields are packaged.
- **[Update Database Configuration for Zero Copy Data Streams](https://help.salesforce.com/s/articleView?id=data.c360_update_db_schema_after_deployment.htm&release=264.0.0&type=5)**  
    When deploying a data kit that contains zero copy data streams, you can update the target database, schema, or table after deployment to match your target environment.
- **[Create an Unstructured Data Lake Object from a Data Kit](https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_create_udlo_from_data_kit.htm&release=264.0.0&type=5)**  
    After you have deployed your data kit in Data 360, you can create an unstructured data lake object (UDLO). All fields are automatically mapped.
- **[Disable a Data Stream Field](https://help.salesforce.com/s/articleView?id=data.c360_a_disable_data_stream_fields.htm&release=264.0.0&type=5)**  
    If a field is no longer required in a data stream, you can disable it. Disabling a field removes it from the data stream, and no new data is ingested. You can’t assign the name of a disabled field to a new field.
- **[Delete a Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_a_data_stream.htm&release=264.0.0&type=5)**  
    You can delete a data stream in Data 360 if the connection is no longer needed.
- **[Edit a Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_a_data_stream.htm&release=264.0.0&type=5)**  
    Edit a data stream in Data 360 for the Amazon Simple Storage Service (Amazon S3), Google Cloud Storage (GCS), Azure, Marketing Cloud Engagement, and Secure File Transfer Protocol (SFTP) connectors. Changing the name of a data stream doesn’t change the name of the data lake object (DLO) that the data stream uses.
- **[Delete Ingested Records in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_data_stream_records.htm&release=264.0.0&type=5)**  
    You can delete data ingested into Data 360. Your data stream must have an upsert refresh mode. The deletion process depends on the type of connector that you’re using.
- **[Supported File Formats in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_supported_file_formats.htm&release=264.0.0&type=5)**  
    Data 360 supports various files and compression formats for your data stream sources.
- **[Data Stream and Data Lake Object Refresh History](https://help.salesforce.com/s/articleView?id=data.c360_a_datastream_dlo_refresh_history.htm&release=264.0.0&type=5)**  
    Data 360 provides record-level statistics of the data ingested by data streams and records processed into a data lake object (DLO).
- **[Monitoring Data Stream Problem Records](https://help.salesforce.com/s/articleView?id=data.c360_a_datastream_dlo_problem_record.htm&release=264.0.0&type=5)**  
    Records that can’t be ingested into Data 360 due to data quality issues are logged as problem records and stored in a problem record data lake object (DLO). Problem records are created when data is ingested through: all structured ingest connectors, Web and Mobile App connectors, and Ingestion APIs.
- **[Using an Existing Data Lake Object to Create a Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_guardrails_existing_data_lake_object.htm&release=264.0.0&type=5)**  
    You can use an existing data lake object (DLO) when creating an S3, Google Cloud Storage, or SFTP data stream. The data stream that initially created the DLO defines the characteristics, such as the primary key, event date time, and record modified field. You can convey how the new data stream’s fields conform to the existing DLO fields.
- **[Ingest Data by Uploading a File](https://help.salesforce.com/s/articleView?id=data.c360_a_upload_a_csv_file.htm&release=264.0.0&type=5)**  
    Create a data stream by bringing in data from a local CSV file into Data 360.
- **[Troubleshoot Data Stream Errors](https://help.salesforce.com/s/articleView?id=data.c360_a_troubleshoot_data_stream_errors.htm&release=264.0.0&type=5)**  
    Data streams can encounter various issues when importing data into Data 360. Use this troubleshooting section to identify and resolve common data streaming errors.