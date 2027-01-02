---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b69c15f4415849c88e3dac469dc8ef68421f871a2f6425dca6b3a12bebb480d4
title: Walk Through a Bulk Query Sample
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/code/asynch-api-code-curl-walkthrough.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-code-curl-walkthrough.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ae550eb2c9bff6d84273848afeff8b9e6ff3cd9e8946c592c659874d5429a1f
products:
  - Salesforce Platform
---

# Walk Through a Bulk Query Sample

This code sample uses cURL to query several account records.

**note:** Before you begin building an integration or other client application:

-   Install your development platform according to its product documentation.
-   Read through all the steps before creating the test client application. Also review the rest of this document to familiarize yourself with terms and concepts.

## Create a Job

1.  Create a file called create-job.xml containing this text.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <jobInfo
        xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <operation>query</operation>
      <object>Account</object>
      <concurrencyMode>Parallel</concurrencyMode>
      <contentType>CSV</contentType>
    </jobInfo>
    ```

2.  Using a command-line window, execute this cURL command to create a job.

    `curl -H "X-SFDC-Session: sessionId" -H "Content-Type: application/xml; charset=UTF-8" -d @create-job.xml https://instance.salesforce.com/services/async/68.0/job`

    **instance** is the portion of the `<serverUrl>` element and **sessionId** is the `<sessionId>` element that you noted in the login response.

    Salesforce returns an XML response with data such as this.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <jobInfo
        xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <id>750x000000009tvAAA</id>
      <operation>query</operation>
      <object>Account</object>
      <createdById>005x0000001WR0lAAG</createdById>
      <createdDate>2016-01-10T00:53:19.000Z</createdDate>
      <systemModstamp>2016-01-10T00:53:19.000Z</systemModstamp>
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


## Add a Batch to the Job

1.  Create a file called query.txt to contain the SOQL query statement.

    ```soql
    SELECT Id, Name FROM Account LIMIT 10
    ```

2.  Using a command-line window, execute this cURL command to add a batch to the job:

    `curl -d @query.txt -H "X-SFDC-Session: sessionId" -H "Content-Type: text/csv; charset=UTF-8" https://instance.salesforce.com/services/async/68.0/job/jobId/batch`

    **jobId** is the job ID returned in the response to the job creation.

    Salesforce returns an XML response with data such as this.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <batchInfo
        xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <id>751x000000009vwAAA</id>
      <jobId>750x000000009tvAAA</jobId>
      <state>Queued</state>
      <createdDate>2016-01-10T00:59:47.000Z</createdDate>
      <systemModstamp>2016-01-10T00:59:47.000Z</systemModstamp>
      <numberRecordsProcessed>0</numberRecordsProcessed>
      <numberRecordsFailed>0</numberRecordsFailed>
      <totalProcessingTime>0</totalProcessingTime>
      <apiActiveProcessingTime>0</apiActiveProcessingTime>
      <apexProcessingTime>0</apexProcessingTime>
    </batchInfo>
    ```

    **note:** When you add a batch to a bulk query job, the Content-Type in the header for the request must be `text/csv`, `application/xml`, or `application/json`, depending on the content type specified when the job was created. The actual SOQL statement supplied for the batch is in plain text format.


## Close the Job

1.  Create a file called close-job.xml containing this text.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <jobInfo xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <state>Closed</state>
    </jobInfo>
    ```

2.  Using a command-line window, execute this cURL command to close the job.

    `curl -H "X-SFDC-Session: sessionId" -H "Content-Type: text/csv; charset=UTF-8" -d @close-job.xml https://instance.salesforce.com/services/async/68.0/job/jobId`

    Salesforce returns an XML response with data such as this.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <jobInfo
        xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <id>750x000000009tvAAA</id>
      <operation>query</operation>
      <object>Account</object>
      <createdById>005x0000001WR0lAAG</createdById>
      <createdDate>2016-01-10T00:53:19.000Z</createdDate>
      <systemModstamp>2016-01-10T00:53:19.000Z</systemModstamp>
      <state>Closed</state>
      <concurrencyMode>Parallel</concurrencyMode>
      <contentType>CSV</contentType>
      <numberBatchesQueued>0</numberBatchesQueued>
      <numberBatchesInProgress>0</numberBatchesInProgress>
      <numberBatchesCompleted>1</numberBatchesCompleted>
      <numberBatchesFailed>0</numberBatchesFailed>
      <numberBatchesTotal>1</numberBatchesTotal>
      <numberRecordsProcessed>10</numberRecordsProcessed>
      <numberRetries>0</numberRetries>
      <apiVersion>36.0</apiVersion>
      <numberRecordsFailed>0</numberRecordsFailed>
      <totalProcessingTime>0</totalProcessingTime>
      <apiActiveProcessingTime>0</apiActiveProcessingTime>
      <apexProcessingTime>0</apexProcessingTime>
    </jobInfo>
    
    ```


## Check the Status of the Job and Batch

1.  Using a command-line window, execute this cURL command to check the job status.

    `curl -H "X-SFDC-Session: sessionId" https://instance.salesforce.com/services/async/68.0/job/jobId`

    Salesforce returns an XML response with data such as this.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <jobInfo
        xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <id>750x000000009tvAAA</id>
      <operation>query</operation>
      <object>Account</object>
      <createdById>005x0000001WR0lAAG</createdById>
      <createdDate>2016-01-10T00:53:19.000Z</createdDate>
      <systemModstamp>2016-01-10T00:53:19.000Z</systemModstamp>
      <state>Open</state>
      <concurrencyMode>Parallel</concurrencyMode>
      <contentType>CSV</contentType>
      <numberBatchesQueued>0</numberBatchesQueued>
      <numberBatchesInProgress>0</numberBatchesInProgress>
      <numberBatchesCompleted>1</numberBatchesCompleted>
      <numberBatchesFailed>0</numberBatchesFailed>
      <numberBatchesTotal>1</numberBatchesTotal>
      <numberRecordsProcessed>10</numberRecordsProcessed>
      <numberRetries>0</numberRetries>
      <apiVersion>36.0</apiVersion>
      <numberRecordsFailed>0</numberRecordsFailed>
      <totalProcessingTime>0</totalProcessingTime>
      <apiActiveProcessingTime>0</apiActiveProcessingTime>
      <apexProcessingTime>0</apexProcessingTime>
    </jobInfo>
    
    ```

2.  Using a command-line window, execute this cURL command to check the batch status.

    `curl -H "X-SFDC-Session: sessionId" https://instance.salesforce.com/services/async/68.0/job/jobId/batch/batchId`

    **batchId** is the batch ID in the response to the batch creation.

    Salesforce returns an XML response with data such as this.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <batchInfo
        xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <id>751x000000009vwAAA</id>
      <jobId>750x000000009tvAAA</jobId>
      <state>Completed</state>
      <createdDate>2016-01-10T00:59:47.000Z</createdDate>
      <systemModstamp>2016-01-10T01:00:19.000Z</systemModstamp>
      <numberRecordsProcessed>10</numberRecordsProcessed>
      <numberRecordsFailed>0</numberRecordsFailed>
      <totalProcessingTime>0</totalProcessingTime>
      <apiActiveProcessingTime>0</apiActiveProcessingTime>
      <apexProcessingTime>0</apexProcessingTime>
    </batchInfo>
    
    
    ```


## Retrieve the Results

1.  Using the command-line window, execute this cURL command to retrieve the batch result list.

    `curl -H "X-SFDC-Session: sessionId" https://instance.salesforce.com/services/async/68.0/job/jobId/batch/batchId/result`

    Salesforce returns an XML response with data such as this.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <result-list xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <result>752x00000004CJE</result>
    </result-list>
    
    ```

    **note:** If the batch required retries, there will be more than one `<result>` element in the output.

2.  Using the command-line window, execute this cURL command to retrieve the results of the query.

    `curl -H "X-SFDC-Session: sessionId" https://instance.salesforce.com/services/async/68.0/job/jobId/batch/batchId/result/resultId`

    **resultId** is the result ID in the response to the batch result list request.

    Salesforce returns a CSV response with data such as this.

    ```nolang
    "Id","Name"
    "001x000xxx4TU4JAAW","name161268--1296595660659"
    "001x000xxx4TU4KAAW","name161269--1296595660659"
    "001x000xxx4TU4LAAW","name161270--1296595660659"
    "001x000xxx4TU4MAAW","name161271--1296595660659"
    "001x000xxx4TU4NAAW","name161272--1296595660659"
    "001x000xxx4TU4OAAW","name161273--1296595660659"
    "001x000xxx4TU4PAAW","name161274--1296595660659"
    "001x000xxx4TU4QAAW","name161275--1296595660659"
    "001x000xxx4TU4RAAW","name161276--1296595660659"
    "001x000xxx4TU4SAAW","name161277--1296595660659"
    
    ```


**See Also**  


-   [How Bulk Queries Are Processed](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-bulk-query-processing.md)
-   [Use Bulk Query](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-using-bulk-query.md)
-   [Walk Through a Bulk Query Sample Using PK Chunking](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-code-curl-walkthrough-pk-chunking.md)

