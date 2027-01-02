---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2c74beb14b917636467e694c7f15da5b7ef3dacc7cfd47899fa34c60374af06
title: Add a Batch to a Job
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/batches/asynch-api-batches-create.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 073869d096307757870b0058757fc6dae2a3570291c8cdb7b207ca4028d9d36e
products:
  - Salesforce Platform
---

# Add a Batch to a Job

Add a new batch to a job by sending a POST request to this URI. The request body contains a list of records for processing.

**URI:**

`/services/async/APIversion/job``/jobid/batch`

**note:** The API version in the URI for all batch operations must match the API version for the associated job.

**Example XML request body**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sObjects xmlns="http://www.force.com/2009/06/asyncapi/dataload">
  <sObject>
    <description>Created from Bulk API</description>
    <name>[Bulk API] Account 0 (batch 0)</name>
  </sObject>
  <sObject>
    <description>Created from Bulk API</description>
    <name>[Bulk API] Account 1 (batch 0)</name>
  </sObject>
</sObjects>
```

In this sample, the batch data is in XML format because the `contentType` field of the associated job was set to `XML`. For alternative formats for batch data, such as CSV or JSON, see [JobInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-jobinfo.md).

**Example XML response body**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<batchInfo
   xmlns="http://www.force.com/2009/06/asyncapi/dataload">
 <id>751D0000000004rIAA</id>
 <jobId>750D0000000002lIAA</jobId>
 <state>Queued</state>
 <createdDate>2009-04-14T18:15:59.000Z</createdDate>
 <systemModstamp>2009-04-14T18:15:59.000Z</systemModstamp>
 <numberRecordsProcessed>0</numberRecordsProcessed>
 <numberRecordsFailed>0</numberRecordsFailed>
 <totalProcessingTime>0</totalProcessingTime>
 <apiActiveProcessingTime>0</apiActiveProcessingTime>
 <apexProcessingTime>0</apexProcessingTime>
</batchInfo>

```

**Example JSON request body**

```nolang
[
   {
      "Name":"[Bulk API] Account 0 (batch 0)",
      "description" : "Created from Bulk API"
   },
   {
      "Name":"[Bulk API] Account 1 (batch 0)",
      "description" : "Created from Bulk API"
   }
]
```

In this sample, the batch data is in JSON format because the `contentType` field of the associated job was set to `JSON`.

**Example JSON response body**

```nolang
{
   "apexProcessingTime":0,
   "apiActiveProcessingTime":0,
   "createdDate":"2015-12-15T21:56:43.000+0000",
   "id":"751D00000004YGZIA2",
   "jobId":"750D00000004SkVIAU",
   "numberRecordsFailed":0,
   "numberRecordsProcessed":0,
   "state":"Queued",
   "systemModstamp":"2015-12-15T21:56:43.000+0000",
   "totalProcessingTime":0
}
```

**note:** You can add batch jobs using non-Bulk API-compliant CSV files. See [Map Data Fields](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-mapping.md).

**See Also**  


-   [Create a Batch with Binary Attachments](https://developer.salesforce.com/docs/platform/api-asynch/binary/binary-create-batch.md)
-   [Get Information for a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info.md)
-   [Monitor a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-monitor.md)
-   [Get Information for All Batches in a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info-all.md)
-   [Interpret Batch State](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-interpret-status.md)
-   [Get a Batch Request](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-request.md)
-   [Get Batch Results](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-results.md)
-   [Quick Start: Bulk API](https://developer.salesforce.com/docs/platform/api-asynch/jobs/asynch-api-jobs-intro.md)
-   [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)
-   [About URIs](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-about-uri.md)
-   [BatchInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-batchinfo.md)
-   [Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart.md)

