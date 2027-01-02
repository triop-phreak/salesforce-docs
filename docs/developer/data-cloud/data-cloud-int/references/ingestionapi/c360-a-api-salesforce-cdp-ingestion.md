---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b7f7162d771853e8360f7f05df7b9c0cbcf4260e55671d494eaef704cc1592e
title: Ingest Data into Data 360
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-salesforce-cdp-ingestion.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-salesforce-cdp-ingestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08c50480ec15527e21890c8d45b9f9c9789230c709cfa2c5e26bbaa8464026cf
products:
  - Data 360
---
# Ingest Data into Data 360

The Ingestion API provides a RESTful interface that supports both streaming and bulk interaction patterns for loading data into Data 360. You can use a single Ingestion API connector for performing both bulk and streaming uploads.

## When to Use Bulk or Streaming Ingestion

Consider the data source and the problem you’re trying to solve when choosing the ingestion mode.

Use bulk ingestion to move large amounts of data on a daily, weekly, or monthly schedule, or to backfill historical data. For example:

- Legacy systems where you can only export data in off-peak hours.
- A new Data 360 org that you want to backfill with historical data.

Use streaming ingestion for small micro-batches of records being updated in near-real time, such as:

- Source system built on modern streaming architectures.
- Change data capture events.
- Consuming data from webhooks.

Here's an example use case to understand it better.

## Example

Imagine you’re an integrator working for Northern Trail Outfitters (NTO). You need to extract the runner profiles and activity logs from NTO’s Track My Run mobile app and load them into Data 360. The marketer you’re working with has indicated that they need the last 90 days of historical data and want all new and updated data on an ongoing basis.

You query the last 90 days from your data warehouse and divide the data into CSV files that meet the bulk ingestion file-size limit. You load the files into Data 360 using bulk ingestion. After the initial dataset is loaded, you synchronize future changes with an upsert operation via streaming ingestion. These updates can be forwarded to Data 360 in micro-batches as soon as the data becomes available.

- [**Get Started with Ingestion API**](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md)

  Before using Ingestion API in Data 360, complete the prerequisites, set up authentication, and know the limits that apply to bulk ingestion and streaming ingestion.

- [**Streaming Ingestion**](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-streaming-ingestion.md)

  The Data 360 Ingestion API uses a fire-and-forget pattern to synchronize micro-batches of updates between the source system and Data 360 in near-real time. Data is processed asynchronously approximately every 3 minutes.

- [**Bulk Ingestion**](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-bulk-ingestion.md)

  With the Data 360 Ingestion API, you can upsert or delete large data sets. Prepare a CSV file, create a job, upload the job data, and monitor the job for failed records.

- [**Real-Time Ingestion**](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-real-time-ingestion-api.md)

  Data 360 can ingest data in real-time using your existing Ingestion API integrations. To do so for an Ingestion API Data Lake Object (DLO), make sure that the Data Model Object (DMO) the DLO is mapped to, is a member of a real-time data graph.

**See Also**

- [Connect Data](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm&type=5)
