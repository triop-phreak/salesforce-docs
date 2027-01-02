---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e63184beeea7b63126785a32f20c1a105c4a3c56ef5f15aac61d86623283a0fe
title: "Step Five: Abort a Job"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/jobs/asynch-api-jobs-abort.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-abort.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f28a97f7c25de2f2adceaed5d4acfd4d6ffdda4dff4353a80356162291e172d
products:
  - Salesforce Platform
---

# Step Five: Abort a Job

Abort an existing job by sending a POST request to this URI. The request URI identifies the job to abort. When a job is aborted, no more records are processed. If changes to data have been committed, they aren’t rolled back.

**URI:** `/services/async/APIversion/job`/jobId

**Example XML request body**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<jobInfo
   xmlns="http://www.force.com/2009/06/asyncapi/dataload">
 <state>Aborted</state>
</jobInfo>

```

**Example XML response body**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<jobInfo
   xmlns="http://www.force.com/2009/06/asyncapi/dataload">
 <id>750D0000000002lIAA</id>
 <operation>insert</operation>
 <object>Account</object>
 <createdById>005D0000001ALVFIA4</createdById>
 <createdDate>2009-04-14T18:15:59.000Z</createdDate>
 <systemModstamp>2009-04-14T18:16:00.000Z</systemModstamp>
 <state>Aborted</state>
 <concurrencyMode>Parallel</concurrencyMode>
 <contentType>XML</contentType>
 <numberBatchesQueued>0</numberBatchesQueued>
 <numberBatchesInProgress>0</numberBatchesInProgress>
 <numberBatchesCompleted>1</numberBatchesCompleted>
 <numberBatchesFailed>0</numberBatchesFailed>
 <numberBatchesTotal>1</numberBatchesTotal>
 <numberRecordsProcessed>2</numberRecordsProcessed>
 <numberRetries>0</numberRetries>
 <apiVersion>36.0</apiVersion>
 <numberRecordsFailed>0</numberRecordsFailed>
 <totalProcessingTime>3647</totalProcessingTime>
 <apiActiveProcessingTime>2136</apiActiveProcessingTime>
 <apexProcessingTime>0</apexProcessingTime>
</jobInfo>

```

**Example JSON request body**

```nolang
{
   "state" : "Aborted"
}
```

**Example JSON response body**

```nolang
{
   "apexProcessingTime" : 0,
   "apiActiveProcessingTime" : 2166,
   "apiVersion" : 36.0,
   "concurrencyMode" : "Parallel",
   "contentType" : "JSON",
   "createdById" : "005D0000001b0fFIAQ",
   "createdDate" : "2015-12-15T21:54:29.000+0000",
   "id" : "750D00000004SkVIAU",
   "numberBatchesCompleted" : 2,
   "numberBatchesFailed" : 0,
   "numberBatchesInProgress" : 0,
   "numberBatchesQueued" : 0,
   "numberBatchesTotal" : 2,
   "numberRecordsFailed" : 0,
   "numberRecordsProcessed" : 2,
   "numberRetries" : 0,
   "object" : "Account",
   "operation" : "insert",
   "state" : "Aborted",
   "systemModstamp" : "2015-12-15T21:54:29.000+0000",
   "totalProcessingTime" : 2870
}
```

**See Also**  


-   [Step Four: Get Job Details](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-get-details.md)
-   [Step One: Create a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-create.md)
-   [Step Two: Monitor a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-monitor.md)
-   [Step Three: Close a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-close.md)
-   [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)
-   [About URIs](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-about-uri.md)
-   [JobInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-jobinfo.md)

