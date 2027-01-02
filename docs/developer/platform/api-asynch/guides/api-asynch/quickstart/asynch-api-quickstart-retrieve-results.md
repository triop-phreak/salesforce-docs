---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ae8695c032d5116493711d97f4a59002a2a8e185bd8fc5617e15c7b8c0fa435
title: "Step 6: Retrieve Batch Results"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/quickstart/asynch-api-quickstart-retrieve-results.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-retrieve-results.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f758ce254def400c351192beff64f825318e3e738a94785721778d03813374b9
products:
  - Salesforce Platform
---

# Step 6: Retrieve Batch Results

When a batch is `Completed`, you must retrieve the batch result to see the status of individual records.

Retrieve the results for an individual batch by running the following cURL command:

`curl https://instance.salesforce.com/services/async/68.0/job/jobId/batch/batchId/result -H "X-SFDC-Session: sessionId"`

**instance** is the portion of the `<serverUrl>` element and **sessionId** is the `<sessionId>` element that you noted in the login response. jobId is the job ID that was returned when you created the job. **batchId** is the batch ID that was returned when you added a batch to the job.

Salesforce returns a response with data such as this:

```nolang
"Id","Success","Created","Error"
"003x0000004ouM4AAI","true","true",""
"003x0000004ouM5AAI","true","true",""
```

The response body is a CSV file with a row for each row in the batch request. If a record was created, the ID is contained in the row. If a record was updated, the value in the `Created` column is false. If a record failed, the `Error` column contains an error message.

**See Also**  


-   [Get Batch Results](https://developer.salesforce.com/docs/platform/api-asynch/batches/asynch-api-batches-get-results.md)
-   [Handle Failed Records in Batches](https://developer.salesforce.com/docs/platform/api-asynch/batches/asynch-api-batches-failed-records.md)

