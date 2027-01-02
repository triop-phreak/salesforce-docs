---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acbfc3db1ecd9f0ce9722bd3061297b250cf51b784a2b5df4bd1c86dcdfc0282
title: Get Information for a Batch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/batches/asynch-api-batches-get-info.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6764d4401078eb2be8902eff9fa76cc91a56fea8f4995ac8533b0d229d0c026a
products:
  - Salesforce Platform
---

# Get Information for a Batch

Get information about an existing batch by sending a GET request to this URI.

**URI:** `/services/async/APIversion/job``/jobid/batch/batchId`

**Example request body**

No request body is allowed.

**Example XML response body**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<batchInfo
   xmlns="http://www.force.com/2009/06/asyncapi/dataload">
 <id>751D0000000004rIAA</id>
 <jobId>750D0000000002lIAA</jobId>
 <state>InProgress</state>
 <createdDate>2009-04-14T18:15:59.000Z</createdDate>
 <systemModstamp>2009-04-14T18:15:59.000Z</systemModstamp>
 <numberRecordsProcessed>0</numberRecordsProcessed>
 <numberRecordsFailed>0</numberRecordsFailed>
 <totalProcessingTime>0</totalProcessingTime>
 <apiActiveProcessingTime>0</apiActiveProcessingTime>
 <apexProcessingTime>0</apexProcessingTime>
</batchInfo>

```

**Example JSON response body**

```nolang
{
   "apexProcessingTime" : 0,
   "apiActiveProcessingTime" : 0,
   "createdDate" : "2015-12-15T22:52:49.000+0000",
   "id" : "751D00000004YGeIAM",
   "jobId" : "750D00000004SkVIAU",
   "numberRecordsFailed" : 0,
   "numberRecordsProcessed" : 0,
   "state" : "InProgress",
   "systemModstamp" : "2015-12-15T22:52:49.000+0000",
   "totalProcessingTime" : 0
}
```

**See Also**  


-   [Add a Batch to a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-create.md)
-   [Monitor a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-monitor.md)
-   [Get Information for All Batches in a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info-all.md)
-   [Interpret Batch State](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-interpret-status.md)
-   [Get a Batch Request](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-request.md)
-   [Get Batch Results](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-results.md)
-   [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)
-   [BatchInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-batchinfo.md)
-   [About URIs](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-about-uri.md)
-   [Quick Start: Bulk API](https://developer.salesforce.com/docs/platform/api-asynch/jobs/asynch-api-jobs-intro.md)
-   [Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart.md)

