---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 618109077fa803b568fd8fcca6860c30b6faa010301777ae8878c30b0b79ccfb
title: Streaming Ingestion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/ingestionapi/c360-a-api-streaming-ingestion.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-streaming-ingestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f105f2b627cea334b42c6f3942096816ece6a5ab7a07c1f85259f10ec5e5eec
products:
  - Data 360
---
# Streaming Ingestion

The Data 360 Ingestion API uses a fire-and-forget pattern to synchronize micro-batches of updates between the source system and Data 360 in near-real time. Data is processed asynchronously approximately every 3 minutes. API field names aren't supported in the payload. To send payloads, go to **Data Cloud Setup**, select **Ingestion API**, and download the object endpoints. Use these endpoints to send the payload.

- [**Insert Records**](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-insert-records.md)

  Load new records and update existing records in a Data 360 object.

- [**Delete Records**](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-delete-records.md)

  Delete records from a Data 360 object.

- [**Synchronous Record Validation**](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-synchronous-record-validation.md)

  Validate your payloads synchronously in development mode before ingesting records.

**See Also**

- [Query Data using Query API](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-queryservices-overview.html)

- [_Data Cloud Integration Guide_: Get Started with Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/references/data-cloud-ingestionapi-ref/c360-a-api-get-started.md)
