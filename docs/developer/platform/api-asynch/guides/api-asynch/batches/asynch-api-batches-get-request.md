---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfee2666b0535e9c7f3a3ac44b79a6e74245155d54d7091dac13940a98a5374f
title: Get a Batch Request
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/batches/asynch-api-batches-get-request.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75c3cbf892fe9f67e908c7f8acd4e2a0747f5c1732a4c6c0bae192d13f260594
products:
  - Salesforce Platform
---

# Get a Batch Request

Get a batch request by sending a GET request to the following URI. This is available in API version 19.0 and later.

Alternatively, you can get a batch request in Salesforce. To track the status of bulk data load jobs and their associated batches, from Setup, in the Quick Find box, enter `Bulk Data Load Jobs`, then select **Bulk Data Load Jobs**. Click the **Job ID** to view the job detail page. The job detail page includes a related list of all the batches for the job. The related list provides **View Request** and **View Response** links for each batch. If the batch is a CSV file, the links return the request or response in CSV format. If the batch is an XML or JSON file, the links return the request or response in XML or JSON format, respectively.

**URI:** ` /services/async/APIversion/job``/jobid/batch/batchId/request `

**Example request body**

No request body is allowed.

**Example XML response body**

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

**Example JSON response body**

```nolang
[
   {
      "Name" : "[Bulk API] Account 0 (batch 0)",
      "description" : "Created from Bulk API"
   },
   {
      "Name" : "[Bulk API] Account 1 (batch 0)",
      "description" : "Created from Bulk API"
   }
]
```

**See Also**

- [Get Information for a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info.md)
- [Monitor a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-monitor.md)
- [Get Information for All Batches in a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info-all.md)
- [Interpret Batch State](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-interpret-status.md)
- [Get Batch Results](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-results.md)
- [Quick Start: Bulk API](https://developer.salesforce.com/docs/platform/api-asynch/jobs/asynch-api-jobs-intro.md)
- [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)
- [About URIs](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-about-uri.md)
- [BatchInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-batchinfo.md)
- [Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart.md)
