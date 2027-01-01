---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fa3b2c3889ac37d4dde2a3cf94a682f5564c87fba40f3161dd0c1c857b4e28f
title: Delete Records by Using a Delete File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_delete_data_stream_records_deletion_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_delete_data_stream_records_deletion_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2da14ac7433924a07296827757f53a170cbea7e46da51ea0e2f29f50c8b1614
description: To delete data records ingested by using the Amazon Simple Storage Service (Amazon S3), Google Cloud Storage (GCS), Microsoft Azure, Ingestion API, or Secure File Transfer Protocol (SFTP) connector, create a delete file. Create the file in CSV or Parquet file format. S3, GCS, and Azure data streams support Parquet file ingestion.
products:
  - Data 360
release: "264"
---
# Delete Records by Using a Delete File

To delete data records ingested by using the Amazon Simple Storage Service (Amazon S3), Google Cloud Storage (GCS), Microsoft Azure, Ingestion API, or Secure File Transfer Protocol (SFTP) connector, create a delete file. Create the file in CSV or Parquet file format. S3, GCS, and Azure data streams support Parquet file ingestion.

For considerations regarding various file formats, review [Supported File Formats in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_supported_file_formats.htm&release=264.0.0&type=5 "Data 360 supports various files and compression formats for your data stream sources.").

When you delete more than 600,000 records between refreshes, the data stream performs a full refresh.

## Delete Records

To delete records:

1. Create a delete file with the list of primary keys of the records to delete.
    
    The primaryKey field in the delete file must match the primary key data type of the data lake object (DLO). For example, if the DLO primary key field is a number, the primary key data type in the delete file must be a number.
    
    - For CSV delete files, wrap the primary key values in double quotes for correct file delimiter detection. Don't use quotes in Parquet delete files.
    - For records ingested from a CSV file, create a headerless delete file in CSV format. Wrap primary key values in double quotes. Edit the file in a plain-text editor, not a spreadsheet application such as Excel, which can reformat the quotes.
    - For records ingested from a Parquet file, create a Parquet delete file with a single column named primaryKey. Don't use quotes around primary key values.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important
    
    The Parquet delete file column name must be exactly `primaryKey`. Don't replace it with your own primary key field name or API name, such as `CustomerId` or `ContactId`. A different column name causes the delete operation to fail or produce unexpected results.
2. Name the delete file by using the prefix Deletion\_ followed by the matching CSV the source file name.
    
    The file name is case-sensitive so make sure that the prefix is exactly "Deletion\_" and the source file name remains unchanged. For example, if a file is named Customer\*, which contains a wildcard, you can name your deletion file Deletion\_Customer.csv or Deletion\_Customer.parquet.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important
    
    To prevent processing errors or unintended data loss, don't overwrite existing deletion files via the SFTP Connector. Instead, create a new, uniquely named file for every deletion request. Make sure that file names are unique and append a timestamp by using this format:
    
    **Format:** `Deletion_{FileNameWildcard}_YYYYMMDDHHMMSS`
    
    **Example:** If your file name wildcard is `UserData`, name your uploaded deletion file similarly to: Deletion\_UserData\_20240514103000.csv
    
    This timestamp format guarantees that the SFTP Connector processes each deletion file independently.
3. In the directory containing the source files, create a subfolder named delete.
4. Upload the delete file to the delete folder.

## Delete Encrypted Records

To delete encrypted records ingested by using an SFTP connector:

1. Locate the schema file created during the [SFTP connection setup](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-sftp-connection.html).
2. Verify that the schema file is in the correct format, and that it's not corrupted. For the file format requirements, see the steps for deleting records.
3. Verify the delete folder and its parent and root folders have Read, Write, and Delete permissions.
4. To delete the schema file, add it to the delete folder.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

Your data stream ingests a file named accounts-file by using the accounts-\* wildcard. The file comes from a bucket named accounts-bucket and a folder named accounts-folder.

- To delete records, create a delete folder under the -folder.
- Depending on the file format, create a file named the accounts Deletion\_-.csv or Deletion\_-.parquet.
- Your folder structure can be accounts-folder/delete/Deletion\_accounts-.csv or accounts-folder/delete/Deletion\_accounts-.parquet.

Sample CSV delete file

```csv

    "0000-0000-0000"
    "0000-0000-0001"
    "0000-0000-0002"
   
```

Sample Parquet delete file

```csv

    primaryKey
    0000-0000-0000
    0000-0000-0001
    0000-0000-0002
   
```