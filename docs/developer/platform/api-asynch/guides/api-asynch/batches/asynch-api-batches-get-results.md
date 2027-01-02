---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 339a2b81cfa0186b16342b41b24dd3ac3b3855ca4a9d4b648bd17d5373f98b8e
title: Get Batch Results
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/batches/asynch-api-batches-get-results.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a31462e1a67c449cc8a6cd74d85d82ed15c6901f2a5b6b9eeadf820c9722712
products:
  - Salesforce Platform
---

# Get Batch Results

Get results of a batch that completed processing by sending a GET request to this URI. If the batch is a CSV file, the response is in CSV format. If the batch is an XML or JSON file, the response is in XML or JSON format, respectively.

Alternatively, you can monitor a Bulk API batch in Salesforce. To track the status of bulk data load jobs and their associated batches, from Setup, in the Quick Find box, enter `Bulk Data Load Jobs`, then select **Bulk Data Load Jobs**. Click the **Job ID** to view the job detail page.

The job detail page includes a related list of all the batches for the job. The related list provides **View Request** and **View Response** links for each batch. If the batch is a CSV file, the links return the request or response in CSV format. If the batch is an XML or JSON file, the links return the request or response in XML or JSON format, respectively. These links are available for batches created in API version 19.0 and later. For Bulk V2 type jobs, batch information is unavailable. The **View Response** link returns the same results as the following URI resource.

**URI:** ` /services/async/APIversion/job``/jobid/batch/batchId/result `

**Example request body**

No request body is allowed.

**Example response body**

**For an XML batch**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<results xmlns="http://www.force.com/2009/06/asyncapi/dataload">
  <result>
    <id>001D000000ISUr3IAH</id>
    <success>true</success>
    <created>true</created>
  </result>
  <result>
    <id>001D000000ISUr4IAH</id>
    <success>true</success>
    <created>true</created>
  </result>
</results>

```

**For a JSON batch**

```nolang
[
   {
      "success" : true,
      "created" : true,
      "id" : "001xx000003DHP0AAO",
      "errors" : []
   },
   {
      "success" : true,
      "created" : true,
      "id" : "001xx000003DHP1AAO",
      "errors" : []
   }
]

```

**For a CSV batch**

```nolang
"Id","Success","Created","Error"
"003D000000Q89kQIAR","true","true",""
"003D000000Q89kRIAR","true","true",""
"","false","false","REQUIRED_FIELD_MISSING:Required fields are missing: [LastName]:LastName --"
```

**note:** The batch result indicates that the last record wasn’t processed successfully because the `LastName` field was missing. The `Error` column includes error information. These error messages are exclusive to the `Failed` state of the job. You must look at the `Success` field for each result row to ensure that all rows were processed successfully. For more information, see [Handle Failed Records in Batches](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-failed-records.md).

**See Also**

- [Add a Batch to a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-create.md)
- [Monitor a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-monitor.md)
- [Get a Batch Request](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-request.md)
- [Get Information for a Batch](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info.md)
- [Get Information for All Batches in a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-get-info-all.md)
- [Interpret Batch State](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-batches-interpret-status.md)
- [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)
- [BatchInfo](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-reference-batchinfo.md)
- [About URIs](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-about-uri.md)
- [Quick Start: Bulk API](https://developer.salesforce.com/docs/platform/api-asynch/jobs/asynch-api-jobs-intro.md)
- [Quick Start: Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart.md)
