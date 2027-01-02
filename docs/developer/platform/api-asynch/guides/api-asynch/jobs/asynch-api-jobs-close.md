---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33addb4935c5a919615f4284c645e4b9fe8dbe40f3e36aa1d8477dd6cbe328eb
title: "Step Three: Close a Job"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/jobs/asynch-api-jobs-close.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-close.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab1b61cffac9d0a7a8f440c5fb7db4b9723349073e261804a4f2a3675cfe2849
products:
  - Salesforce Platform
---

# Step Three: Close a Job

Close a job by sending a POST request to this URI. The request URI identifies the job to close. When a job is closed, no more batches can be added.

**URI:** `/services/async/APIversion/job`/jobId

**Example XML request body**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<jobInfo
   xmlns="http://www.force.com/2009/06/asyncapi/dataload">
 <state>Closed</state>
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
 <systemModstamp>2009-04-14T18:15:59.000Z</systemModstamp>
 <state>Closed</state>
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
   "state" : "Closed"
}
```

**Example JSON response body**

```nolang
{
   "apexProcessingTime" : 0,
   "apiActiveProcessingTime" : 5059,
   "apiVersion" : 36.0,
   "concurrencyMode" : "Parallel",
   "contentType" : "JSON",
   "createdById" : "005xx000001SyhGAAS",
   "createdDate" : "2015-11-19T01:45:03.000+0000",
   "id" : "750xx000000000GAAQ",
   "numberBatchesCompleted" : 10,
   "numberBatchesFailed" : 0,
   "numberBatchesInProgress" : 0,
   "numberBatchesQueued" : 0,
   "numberBatchesTotal" : 10,
   "numberRecordsFailed" : 0,
   "numberRecordsProcessed" : 100,
   "numberRetries" : 0,
   "object" : "Account",
   "operation" : "insert",
   "state" : "Closed",
   "systemModstamp" : "2015-11-19T01:45:03.000+0000",
   "totalProcessingTime" : 5759
}
```

**See Also**  


-   [Step One: Create a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-create.md)
-   [Step Two: Monitor a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-monitor.md)
-   [Step Four: Get Job Details](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-get-details.md)
-   [Step Five: Abort a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-jobs-abort.md)
-   [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)
-   [About URIs](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-about-uri.md)
-   [JobInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-jobinfo.md)
-   [Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart.md)

