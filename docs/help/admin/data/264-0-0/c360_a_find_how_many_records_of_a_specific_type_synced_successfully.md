---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b692c2ce6e12b008c59c973a72bdafe323e3e98d5ad3c567d3a217eae970c88
title: Find How Many Records of a Specific Type Synced Successfully
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_find_how_many_records_of_a_specific_type_synced_successfully.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_find_how_many_records_of_a_specific_type_synced_successfully.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f758091c089d46e3fc9d453fe3ea69e347b914aea6a89feb5d725ec9b623e762
description: Determine how many records of a specific file type (for example, HTML, PDF, and images) from the Web Content (Crawler or Sitemap) connector were ingested.
products:
  - Data 360
release: "264"
---
# Find How Many Records of a Specific Type Synced Successfully

Determine how many records of a specific file type (for example, HTML, PDF, and images) from the Web Content (Crawler or Sitemap) connector were ingested.

Use this procedure to count the number of files that were ingested based on the file type. This is helpful to use when youget reports that images are not ingesting and you want to track the number of image files that are ingested.

1. From App Launcher, select **Data Cloud**.
2. Open the **Data Streams** tab, open the relevant data stream, and copy the data stream Object API Name, for example: `SffWeb-Crawler__dll`.
3. Open the **Query Editor** tab, and create a new query. Get familiar with the [Query Editor](https://help.salesforce.com/s/articleView?id=data.c360_a_create_queries_a_query_editor.htm&language=en_US) to understand how to create queries.
4. For your new query, use the following format examples.
    1. **HTML Pages**: `SELECT COUNT(*) FROM "<your_Object_API_Name>" WHERE "ContentType__c" = 'html'`
    2. **PDF Files**: `SELECT COUNT(*) FROM "<your Object API Name>" WHERE "ContentType__c" = application/'pdf'`
    3. **Image Files**: `SELECT COUNT(*) FROM "<your Object API Name>" WHERE "ContentType__c" = 'image/png'`

#### See Also

- [_Salesforce Help_: Monitor the Status of Data Ingestion for Unstructured Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_monitor_the_status_of_unstructured_connectors_data_ingestion.htm&release=264.0.0&type=5 "You can monitor the status of data ingested by the Web Contnet (Crawler and Sitemap) connectors, using the Data Cloud’s Data Streams tab and Query Editor.")