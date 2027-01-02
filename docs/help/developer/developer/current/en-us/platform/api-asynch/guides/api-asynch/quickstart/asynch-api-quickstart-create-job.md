---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9201b03bc7dae8c1f5952cb38b7876306fb0fced9b6423d7f0e2a5cfee858389
title: "Step 2: Create a Job"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/quickstart/asynch-api-quickstart-create-job.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-create-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bd0582232309533505e740da48308d572c7fe55992002099db9d1bd6924534a
products:
  - Salesforce Platform
---

# Step 2: Create a Job

Before you can load data, you first create a job. The job specifies the type of object, such as Contact, that you’re loading and the operation that you’re performing, such as query, queryAll, insert, update, upsert, or delete. A job also grants you some control over the data load process. For example, you can abort a job that is in progress.

1.  Create a text file called job.txt containing this text:

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <jobInfo xmlns="http://www.force.com/2009/06/asyncapi/dataload">
        <operation>insert</operation>
        <object>Contact</object>
        <contentType>CSV</contentType>
    </jobInfo>
    ```

    **warning:** The operation value must match that shown here. For example, you get an error if you use `INSERT` instead of `insert`.

2.  Using a command-line window, execute the following cURL command:

    `curl https://instance.salesforce.com/services/async/68.0/job -H "X-SFDC-Session: sessionId" -H "Content-Type: application/xml; charset=UTF-8" -d @job.txt`

    **instance** is the portion of the `<serverUrl>` element and **sessionId** is the `<sessionId>` element that you noted in the login response.

    **note:** When running cURL examples, you can get an error on Mac and Linux systems due to the presence of the exclamation mark special character in the session ID argument. To avoid getting this error, either escape the exclamation mark by inserting a backslash before it (\\!) or enclose the session ID within single quotes.

    Salesforce returns an XML response with data such as this:

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <jobInfo
       xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <id>750x0000000005LAAQ</id>
      <operation>insert</operation>
      <object>Contact</object>
      <createdById>005x0000000wPWdAAM</createdById>
      <createdDate>2009-09-01T16:42:46.000Z</createdDate>
      <systemModstamp>2009-09-01T16:42:46.000Z</systemModstamp>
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
      <apiVersion>68.0</apiVersion>
      <numberRecordsFailed>0</numberRecordsFailed>
      <totalProcessingTime>0</totalProcessingTime>
      <apiActiveProcessingTime>0</apiActiveProcessingTime>
      <apexProcessingTime>0</apexProcessingTime>
    </jobInfo>
    ```

3.  Note the value of the job ID returned in the `<id>` element. Use this ID in subsequent operations.

**See Also**

- [Step One: Create a Job](https://developer.salesforce.com/docs/platform/api-asynch/jobs/asynch-api-jobs-create.md)
