---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f043ecccf375d2812586af9b051dc7340df07394620b05062b76a2488719b383
title: What’s the Difference Between Bulk API 2.0 and Bulk API?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/introduction/bulk-common-diff-two-versions.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/bulk-common-diff-two-versions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d334fb73fa3c66ab17ece1543f85e10d5566bf8a13cf58da1e56dc2230727e18
products:
  - Salesforce Platform
---

# What’s the Difference Between Bulk API 2.0 and Bulk API?

Although Bulk API 2.0's predecessor, “Bulk API”, is available, use Bulk API 2.0 instead of Bulk API if you want a more streamlined workflow. Bulk API 2.0 provides a simple interface to load large amounts of data into your Salesforce org and to perform bulk queries on your org data. Its design is more consistent and better integrated with other Salesforce APIs. Bulk API 2.0 also has the advantage of future innovation.

Bulk API 2.0 allows for:

- Less client-side code writing.
- Easy-to-monitor job status.
- Automatic retry of failed records.
- Support for parallel processing.
- Fewer calls are required to complete ingest or query workflows.
- Easier batch management.

Here's an example of the Bulk API 2.0 query workflow:

![Bulk API 2.0 query workflow](https://developer.salesforce.com/media/api-asynch/api_common_compare_bulk_2.png)

Bulk API's query workflow is more complex - requiring the creation of batches and iterating through the retrieval of result sets:

![Bulk API query workflow](https://developer.salesforce.com/media/api-asynch/api_common_compare_bulk_1.png)

Bulk API 2.0's ingest workflow is the same for insert, update, delete, hard delete, and upsert operations. You:

1.  Create a job
2.  Upload job data
3.  Set job state to `UploadComplete`
4.  Get results

If the feature set and limits are a unique match to your project requirements, use Bulk API.

This table shows a basic feature set comparison between Bulk API 2.0 and Bulk API.

| Feature                   | Bulk API 2.0                                                                                                                                                                                                                                         | Bulk API                                                                                                                                                               |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ingest Availability       | 41.0 and later                                                                                                                                                                                                                                       | 16.0 and later                                                                                                                                                         |
| Query Availability        | 47.0 and later                                                                                                                                                                                                                                       | 21.0 and later                                                                                                                                                         |
| Authentication            | Supports all OAuth 2.0 flows supported by other Salesforce REST APIs, including DPoP-bound access tokens.                                                                                                                                            | Supports OAuth 2.0 access tokens, including DPoP-bound access tokens, in an `Authorization` header. Also supports a session ID in an `X-SFDC-Session` header (legacy). |
| Ingest Data Format        | CSV                                                                                                                                                                                                                                                  | CSV, XML, JSON, and binary attachment processing                                                                                                                       |
| Feed Tracking             | Disabled during the operation                                                                                                                                                                                                                        | Disabled during the operation                                                                                                                                          |
| Large File Batching       | Simplifies uploading large amounts of data by breaking the data into batches and providing parallelism automatically. Upload a CSV file with your record data and check back when the results are ready. All results are returned from one endpoint. | Large files must be batched manually, either with custom code or by hand.                                                                                              |
| Support for big objects   | <ul><li>Ingest</li><li>Query</li></ul>                                                                                                                                                                                                               | <ul><li>Ingest</li><li>Query</li></ul>                                                                                                                                 |
| Query Job Optimization    | Automatically performs PK chunking.                                                                                                                                                                                                                  | PK chunking is manually invoked and configured.                                                                                                                        |
| Query Results Retrieval   | All in a single endpoint.                                                                                                                                                                                                                            | Iterate through the retrieval of individual result sets.                                                                                                               |
| Daily Upload Limits       | Limits by total _records_ uploaded per day. Available to clients via REST API `/limits` endpoint.                                                                                                                                                    | Limits by quantity of _batches_ per day                                                                                                                                |
| Data Loader Compatibility | Yes                                                                                                                                                                                                                                                  | Yes                                                                                                                                                                    |

For a detailed comparison of Bulk API 2.0 and Bulk API limits, see [Bulk API and Bulk API 2.0 Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm).
