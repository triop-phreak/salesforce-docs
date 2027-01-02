---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e74f134c465f36990c6270890bcf157ec74131cbcf1efc670961397f14ff323e
title: "Step One: Create a Job"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/jobs/asynch-api-jobs-create.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54ad9882e367cae86facc38d7c6ccc7cc277a5ed042132ca9d125a399baa9f77
products:
  - Salesforce Platform
---

# Step One: Create a Job

Create a job by sending a POST request to this URI. The request body identifies the type of object processed in all associated batches.

**URI:** `/services/async/APIversion/job`

**Example XML request body**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<jobInfo
   xmlns="http://www.force.com/2009/06/asyncapi/dataload">
 <operation>insert</operation>
 <object>Account</object>
 <contentType>CSV</contentType>
</jobInfo>
```

**Example XML response body**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<jobInfo
    xmlns="http://www.force.com/2009/06/asyncapi/dataload">
  <id>750D00000004SkLIAU</id>
  <operation>insert</operation>
  <object>Account</object>
  <createdById>005D0000001b0fFIAQ</createdById>
  <createdDate>2015-12-15T21:41:45.000Z</createdDate>
  <systemModstamp>2015-12-15T21:41:45.000Z</systemModstamp>
  <state>Open</state>
  <concurrencyMode>Parallel</concurrencyMode>
  <contentType>CSV</contentType>
  <numberBatchesQueued>0</numberBatchesQueued>
  <numberBatchesInProgress>0</numberBatchesInProgress>
  <numberBatchesCompleted>0</numberBatchesCompleted>
  <numberBatchesFailed>0</numberBatchesFailed>
  <numberBatchesTotal>0</numberBatchesTotal>
  <numberRecordsProcessed>0</numberRecordsProcessed>
  <numberRetries>0</numberRetries>
  <apiVersion>36.0</apiVersion>
  <numberRecordsFailed>0</numberRecordsFailed>
  <totalProcessingTime>0</totalProcessingTime>
  <apiActiveProcessingTime>0</apiActiveProcessingTime>
  <apexProcessingTime>0</apexProcessingTime>
</jobInfo>
```

**Example JSON request body**

```nolang
{
  "operation" : "insert",
  "object" : "Account",
  "contentType" : "JSON"
}
```

**Example JSON response body**

```nolang
{
   "apexProcessingTime" : 0,
   "apiActiveProcessingTime" : 0,
   "apiVersion" : 36.0,
   "concurrencyMode" : "Parallel",
   "contentType" : "JSON",
   "createdById" : "005D0000001b0fFIAQ",
   "createdDate" : "2015-12-15T20:45:25.000+0000",
   "id" : "750D00000004SkGIAU",
   "numberBatchesCompleted" : 0,
   "numberBatchesFailed" : 0,
   "numberBatchesInProgress" : 0,
   "numberBatchesQueued" : 0,
   "numberBatchesTotal" : 0,
   "numberRecordsFailed" : 0,
   "numberRecordsProcessed" : 0,
   "numberRetries" : 0,
   "object" : "Account",
   "operation" : "insert",
   "state" : "Open",
   "systemModstamp" : "2015-12-15T20:45:25.000+0000",
   "totalProcessingTime" : 0
}
```

In these samples, the `contentType` field indicates that the batches associated with the job are in CSV format. For alternative options, such as XML or JSON, see [JobInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-jobinfo.md).

**warning:** The operation value must match that shown in [JobInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-jobinfo.md). For example, you get an error if you use INSERT instead of insert.

**See Also**

- [Create a Job for Batches with Binary Attachments](https://developer.salesforce.com/docs/platform/api-asynch/binary/binary-create-job.md)
- [Step Four: Get Job Details](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-get-details.md)
- [Step Three: Close a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-close.md)
- [Step Five: Abort a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-abort.md)
- [Add a Batch to a Job](https://developer.salesforce.com/docs/platform/api-asynch/batches/asynch-api-batches-create.md)
- [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)
- [About URIs](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-about-uri.md)
- [JobInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-jobinfo.md)
- [Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart.md)
