---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d43230f47b08b7612a7e75be2fa2f7872a72e3ca809a3eda268d0bf8bb8510da
title: Get Information for All Batches in a Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/batches/asynch-api-batches-get-info-all.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info-all.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 547543680e4d0a2af35f84a8ad16b926f2aa037e95eade61d67bb17e7eb2db19
products:
  - Salesforce Platform
---

# Get Information for All Batches in a Job

Get information about all batches in a job by sending a GET request to this URI.

**URI:** `/services/async/APIversion/job``/jobid/batch`

**Method:** GET

**Example request body**

No request body is allowed.

**Example XML response body**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<batchInfoList
   xmlns="http://www.force.com/2009/06/asyncapi/dataload">
 <batchInfo>
  <id>751D0000000004rIAA</id>
  <jobId>750D0000000002lIAA</jobId>
  <state>InProgress</state>
  <createdDate>2009-04-14T18:15:59.000Z</createdDate>
  <systemModstamp>2009-04-14T18:16:09.000Z</systemModstamp>
  <numberRecordsProcessed>0</numberRecordsProcessed>
  <numberRecordsFailed>0</numberRecordsFailed>
  <totalProcessingTime>0</totalProcessingTime>
  <apiActiveProcessingTime>0</apiActiveProcessingTime>
  <apexProcessingTime>0</apexProcessingTime>
 </batchInfo>
 <batchInfo>
  <id>751D0000000004sIAA</id>
  <jobId>750D0000000002lIAA</jobId>
  <state>InProgress</state>
  <createdDate>2009-04-14T18:16:00.000Z</createdDate>
  <systemModstamp>2009-04-14T18:16:09.000Z</systemModstamp>
  <numberRecordsProcessed>800</numberRecordsProcessed>
  <numberRecordsFailed>0</numberRecordsFailed>
  <totalProcessingTime>5870</totalProcessingTime>
  <apiActiveProcessingTime>0</apiActiveProcessingTime>
  <apexProcessingTime>2166</apexProcessingTime>
 </batchInfo>
</batchInfoList>

```

**Example JSON response body**

```nolang
{
   "batchInfo" : [
      {
         "apexProcessingTime" : 0,
         "apiActiveProcessingTime" : 0,
         "createdDate" : "2015-12-15T21:56:43.000+0000",
         "id" : "751D00000004YGZIA2",
         "jobId" : "750D00000004SkVIAU",
         "numberRecordsFailed" : 0,
         "numberRecordsProcessed" : 0,
         "state" : "Queued",
         "systemModstamp" : "2015-12-15T21:57:19.000+0000",
         "totalProcessingTime" : 0
      },
      {
         "apexProcessingTime" : 0,
         "apiActiveProcessingTime" : 2166,
         "createdDate" : "2015-12-15T22:52:49.000+0000",
         "id" : "751D00000004YGeIAM",
         "jobId" : "750D00000004SkVIAU",
         "numberRecordsFailed" : 0,
         "numberRecordsProcessed" : 800,
         "state" : "Completed",
         "systemModstamp" : "2015-12-15T22:54:54.000+0000",
         "totalProcessingTime" : 5870
      }
   ]
}
```

**See Also**  


-   [Add a Batch to a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-create.md)
-   [Monitor a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-monitor.md)
-   [Get Information for a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info.md)
-   [Interpret Batch State](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-interpret-status.md)
-   [Get a Batch Request](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-request.md)
-   [Get Batch Results](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-results.md)
-   [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)
-   [BatchInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-batchinfo.md)
-   [About URIs](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-about-uri.md)
-   [Quick Start: Bulk API](https://developer.salesforce.com/docs/platform/api-asynch/jobs/asynch-api-jobs-intro.md)
-   [Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart.md)

