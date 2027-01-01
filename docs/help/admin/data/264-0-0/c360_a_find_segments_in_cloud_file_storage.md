---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a48442dc9f740af308bc1b2fd7e979d533cb6b5827756c96e4e466cf4d429514
title: Find Activated Data in File Storage Platforms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_find_segments_in_cloud_file_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_find_segments_in_cloud_file_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e66bf841213c71f9f84813b063afbd23095c196e4916b427c3878b617171607
description: After you create and activate segments/DMOs to file storage platforms, view them in their respective storage locations.
products:
  - Data 360
release: "264"
---
# Find Activated Data in File Storage Platforms

After you create and activate segments/DMOs to file storage platforms, view them in their respective storage locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important For non-segment activations, such as batch DMO and API activations, the output file name always uses `<ActivationName>`, irrespective of the activation target’s predetermined file name selection.

## Find Activated Files in Amazon S3

After you create and activate segments to Amazon S3, a subfolder called Salesforce-c360-Segments is automatically created when the first segment is activated to Amazon S3.

Access Amazon S3.

- For activations with S3 (Legacy) as the target, a subfolder called Salesforce-c360-Segments is automatically created when the first segment/DMO is activated. Go to the path /{bucket}/{parentFolder}/Salesforce\_c360\_Segments.
    - For segment activations, activated files are created in the format {yyyy}/{MM}/{dd}/{HH}/{segmentName}\_{activationName}\_{yyyyMMddHHmmssSS}/
    - For batch DMO activations, activated files are created in the format {yyyy}/{MM}/{dd}/{HH}/{activationName}\_{yyyyMMddHHmmssSS}/
- For activations with Amazon S3 as the target, activated files are placed in the parent or child directory based on your configuration. Go to the path /{bucket}/{parentFolder}/{childFolder}/{automaticFolder} based on your configuration.
    - For segment activations, activated files are created in the format {segmentName}\_{activationName}\_DateTimeSuffix\_Part#.FileFormat.CompressionFormat.PGPEncryption
    - For batch DMO activations, activated files are created in the format {activationName}\_DateTimeSuffix\_Part#.FileFormat.CompressionFormat.PGPEncryption.

## Find Activated Files in SFTP Server

After you create and activate segments/DMOs to the SFTP server, activated files are placed accordingly in the parent or child directory based on your configuration.

1. Access the SFTP server.
2. Go to the server you configured in SFTP target.
3. Go to the path /Parent directory/Child directory/Automatic folder based on your configuration.
    
    Activated files are created in the format: /FileName\_DateTimeSuffix\_Part#.FileFormat.CompressionFormat.PGPEncryption.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note The datetime suffix in the file name is provided in UTC time.
    
    Example file name: /TeenagersInNewyork\_EmailCampaign\_2023-07-30-17-55-45-216\_00000.csv.gz.pgp
    
    ![View activated profiles in data explorer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_file_name_example.png)

## Find Activated Files in Google Cloud Storage

After you create and activate segments/DMOs to Google Cloud Storage bucket, activated files are placed accordingly in the parent or child directory based on your configuration.

1. Access the Google Cloud Storage bucket.
2. Go to the bucket you configured in Google Cloud Storage.
3. Go to the path /Parent directory/Child directory/Automatic folder based on your configuration.
    
    Activated files are created in the format: /FileName\_DateTimeSuffix\_Part#.FileFormat.CompressionFormat
    
    CompressionFormat is optional.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note The datetime suffix in the file name is provided in UTC time.
    
    Example file name: /TeenagersInNewyork\_EmailCampaign\_2023-07-30-17-55-45-216\_00000.csv.gz
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important A system-generated folder named aws-datasync is created in the folder where the files are activated. Do not take any action on this folder as it will be removed automatically when there are no activations running.

## Find Activated Files in Microsoft Azure Blob Storage

After you create and activate segments/DMOs to the Microsoft Azure Blob Storage container, activated files are placed accordingly in the parent or child directory based on your configuration.

1. Access the Microsoft Azure Blob Storage container.
2. Go to the container you configured in Microsoft Azure Blob Storage.
3. Go to the path /Container path/Child directory/Automatic folder based on your configuration.
    
    Activated files are created in the format: /FileName\_DateTimeSuffix\_Part#.FileFormat.CompressionFormat
    
    CompressionFormat is optional.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note The datetime suffix in the file name is provided in UTC time.
    
    Example file name: /TeenagersInNewyork\_EmailCampaign\_2023-07-30-17-55-45-216\_00000.csv.gz
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)
    
    Important A system-generated folder named aws-datasync is created in the folder where the files are activated. Do not take any action on this folder as it will be removed automatically when there are no activations running.

#### See Also

- [_Salesforce Help_: File Name Examples (SFTP, GCS, Azure)](https://help.salesforce.com/s/articleView?id=data.c360_a_file_name_examples.htm&release=264.0.0&type=5 "Based on the values configured for the fields of your file storage activation target, here are some examples of file names for Data 360 external activations.")