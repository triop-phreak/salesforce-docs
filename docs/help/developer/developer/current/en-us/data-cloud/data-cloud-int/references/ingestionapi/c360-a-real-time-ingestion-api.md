---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67852762765d262ed4675b26f353b01a7f1b7d3aa3f146e92c3ca75bd3ef7937
title: Real-Time Ingestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-real-time-ingestion-api.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-real-time-ingestion-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59e95b57ba4f95e7b9aaa57331e3b8c9413bb91e1a9512bddf4340faf2b33846
products:
  - Data 360
---
# Real-Time Ingestion

Use your existing Ingestion API integrations to ingest data in real time. For an Ingestion API data lake object (DLO), map the DLO to a data model object (DMO) that's part of a real-time data graph.

The real-time layer makes ingested data available immediately. Use it for real-time Identity Resolution, calculated insights, segmentation, and actions.

**note:** In typical production scenarios, 95% of events complete end-to-end ingestion from capture through real-time layer activation within approximately 500 milliseconds under the Sub-Second Real-Time Profile. Actual performance can vary based on your source system, network conditions, data volume, transformation logic, and real-time data graph configuration. Real-time ingestion supports multiple channels, including Web SDK, Mobile SDK, and Server-to-Server (S2S) ingestion.

## Things to Consider

- **Only streaming data ingestion is supported:** Bulk data ingestion is not supported for real-time data ingestion.
- **Ingested objects need a foreign key relationship with the DMO:** Real-time ingestion only ingests objects that have a foreign key qualifier field mapped to the primary DMO of the real-time data graph. Events without the foreign key qualifier field are synced through the standard Data 360 pipeline. For example, if your data graph is of a unified individual the primary DMO is an individual. See [Fully Qualified Key in Data Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_dlo_dmo_key_qualifiers.htm&type=5).
- **Cannot delete data in real-time:** Data can only be appended or updated in real-time. Any delete operation is performed using the standard Data 360 pipeline ingestion process.
- **During Upsert, old records aren’t deleted in real-time:** Any new data that is upserted will be done so in real-time. However, any deletes to be made on the old records are not in real-time and are only performed using the standard Data 360 pipeline.
- **Billing is based on SSRT events and API usage type:** Your Data 360 Services card is charged for events ingested in real-time.
- **Real-time data ingestion is enabled by default for all newly created real-time data graphs:** If you don’t want to ingest data in real-time, you can disable it.

## Disable Real-Time Data Ingestion

If you don't want to ingest data in real time, on the Real-Time Consumption Limits page in the New Data Graph window, select **Off** for **Real-Time Data Ingestion**. When you turn off real-time ingestion, data syncs through the standard Data 360 pipeline.

## Example

Imagine you work for an auto manufacturer. Your objective is to create a service where you can identify when a vehicle has broken down, and proactively reach out to the customer who owns the vehicle, and send roadside assistance.
Using Real-Time Ingestion API, you can ingest the vehicle telemetry data in real-time into Data 360. With this data, you can identify a break-down in real-time and create a support case in Service Cloud to send assistance.
