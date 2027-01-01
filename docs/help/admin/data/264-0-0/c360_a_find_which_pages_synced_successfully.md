---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee6bfd46e9d9e8db9618cb69aad40095e790f7bfcbafd4d881c4a6734a282133
title: List Which Pages Synced Successfully
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_find_which_pages_synced_successfully.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_find_which_pages_synced_successfully.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a050938e19a1333bb9223e3fa9017c0d2ddbf3667a20c0f4f90d44c995478a85
description: View the details of the pages and attachments that were successfully ingested by the Web Content (Crawler or Sitemap) connector.
products:
  - Data 360
release: "264"
---
# List Which Pages Synced Successfully

View the details of the pages and attachments that were successfully ingested by the Web Content (Crawler or Sitemap) connector.

Use this procedure to view ingestion details about specific pages and their related attachments.

1. From App Launcher, select **Data Cloud**.
2. Open the **Data Streams** tab, open the relevant data stream, and copy the data stream Object API Name, for example: `SffWeb-Crawler__dll`.
3. Open the Query Editor tab, and create a new query. Get familiar with the [Query Editor](https://help.salesforce.com/s/articleView?id=data.c360_a_create_queries_a_query_editor.htm&language=en_US) to understand how to create queries.
4. For your new query, use this format and adjust the limit according to the number of records the connector ingested: `SELECT * FROM "<your Object API Name>" LIMIT 4000`

#### See Also

- [_Salesforce Help_: Monitor the Status of Data Ingestion for Unstructured Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_monitor_the_status_of_unstructured_connectors_data_ingestion.htm&release=264.0.0&type=5 "You can monitor the status of data ingested by the Web Contnet (Crawler and Sitemap) connectors, using the Data Cloud’s Data Streams tab and Query Editor.")