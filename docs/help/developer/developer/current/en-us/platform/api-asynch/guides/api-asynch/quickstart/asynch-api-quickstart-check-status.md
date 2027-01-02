---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c108f007c814e2041bbf85a7ae70e865a8eb3c678cfed79f3b8a08b22a34d5c5
title: "Step 5: Check Batch Status"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/quickstart/asynch-api-quickstart-check-status.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-check-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0513c40e92c5b55d4b9886e98844f26046e499838b2b9fef4607c10065a099b
products:
  - Salesforce Platform
---

# Step 5: Check Batch Status

You can check the status of an individual batch by running this cURL command.

`curl https://instance.salesforce.com/services/async/68.0/job/jobId/batch/batchId -H "X-SFDC-Session: sessionId"`

**instance** is the portion of the `<serverUrl>` element and **sessionId** is the `<sessionId>` element that you noted in the login response. **jobId** is the job ID that was returned when you created the job. **batchId** is the batch ID that was returned when you added a batch to the job.

Salesforce returns an XML response with data such as this:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<batchInfo
   xmlns="http://www.force.com/2009/06/asyncapi/dataload">
  <id>751x00000000079AAA</id>
  <jobId>750x0000000005LAAQ</jobId>
  <state>Completed</state>
  <createdDate>2009-09-01T17:44:45.000Z</createdDate>
  <systemModstamp>2009-09-01T17:44:45.000Z</systemModstamp>
  <numberRecordsProcessed>2</numberRecordsProcessed>
  <numberRecordsFailed>0</numberRecordsFailed>
  <totalProcessingTime>5820</totalProcessingTime>
  <apiActiveProcessingTime>2166</apiActiveProcessingTime>
  <apexProcessingTime>0</apexProcessingTime>
</batchInfo>
```

If Salesforce can’t read the batch content or if the batch contains errors, such as invalid field names in the CSV header row, the batch state is `Failed`. When the batch state is `Completed`, all records in the batch have been processed. However, individual records could have failed. To see the status of individual records, retrieve the batch result.

Checking the status of each individual batch isn't necessary. You can check the status for all batches that are part of the job by running this cURL command:

`curl https://instance.salesforce.com/services/async/68.0/job/jobId/batch -H "X-SFDC-Session: sessionId"`

**See Also**  


-   [Get Information for a Batch](https://developer.salesforce.com/docs/platform/api-asynch/batches/asynch-api-batches-get-info.md)
-   [Get Information for All Batches in a Job](https://developer.salesforce.com/docs/platform/api-asynch/batches/asynch-api-batches-get-info-all.md)
-   [Interpret Batch State](https://developer.salesforce.com/docs/platform/api-asynch/batches/asynch-api-batches-interpret-status.md)

