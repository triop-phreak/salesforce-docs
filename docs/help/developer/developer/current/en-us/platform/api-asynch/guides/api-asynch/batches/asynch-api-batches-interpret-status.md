---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4cc82771966d9a25b803a24c78272d6a82b3617a15eab0ec4c24095cfe327901
title: Interpret Batch State
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/batches/asynch-api-batches-interpret-status.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-interpret-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ceced172a6233f3637d04cc948298adc15e7e2ec0fe7b6d6610c68ccefb9b57c
products:
  - Salesforce Platform
---

# Interpret Batch State

This list gives you more details about the various states, also known as statuses, of a batch. The batch state informs you whether to proceed to get the results, or whether you must wait or fix errors related to your request.

**`Queued`:** Processing of the batch hasn’t started yet. If the job associated with this batch is aborted, the batch isn’t processed and its state is set to `NotProcessed`.

**`InProgress`:** The batch is being processed. If the job associated with the batch is aborted, the batch is still processed to completion. You must close the job associated with the batch so that the batch can finish processing.

**`Completed`:** The batch has been processed completely, and the result resource is available. The result resource indicates if some records failed. A batch can be completed even if some or all the records failed. If a subset of records failed, the successful records aren’t rolled back.

**`Failed`:** The batch failed to process the full request due to an unexpected error, such as the request is compressed with an unsupported format, or an internal server error. Even if the batch failed, some records could have completed successfully. If the `numberRecordsProcessed` field in the response is greater than zero, you should get the results to see which records were processed, and if they were successful.

**`NotProcessed`:** The batch won’t be processed. This state is assigned when a job is aborted while the batch is queued. For bulk queries, if the job has PK chunking enabled, this state is assigned to the original batch that contains the query when the subsequent batches are created. After the original batch is changed to this state, you can monitor the subsequent batches and retrieve each batch’s results when it’s completed.

**See Also**  


-   [Add a Batch to a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-create.md)
-   [Monitor a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-monitor.md)
-   [Get Information for All Batches in a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info-all.md)
-   [Get a Batch Request](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-request.md)
-   [Get Batch Results](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-results.md)
-   [Handle Failed Records in Batches](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-failed-records.md)
-   [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)
-   [BatchInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-batchinfo.md)
-   [About URIs](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-about-uri.md)
-   [Quick Start: Bulk API](https://developer.salesforce.com/docs/platform/api-asynch/jobs/asynch-api-jobs-intro.md)
-   [Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart.md)

