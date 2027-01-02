---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc8cfa0a5be70d91b6b0ae814fa943777906243e631e608895af898c0c83bb9e
title: Create a Job for Batches with Binary Attachments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/binary/binary-create-job.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/binary-create-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7fbfea01136e3b41a2a7e7856d68ac8f651a5c996758fffebf2e37eefec3832
products:
  - Salesforce Platform
---

# Create a Job for Batches with Binary Attachments

You can use cURL to create a job for batches containing Attachment records.

For more information, see [Walkthrough Sending HTTP Requests with cURL](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart-requests-intro.md).

1.  Create a text file called job.txt containing this text.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <jobInfo xmlns="http://www.force.com/2009/06/asyncapi/dataload">
        <operation>insert</operation>
        <object>Attachment</object>
        <contentType>ZIP_CSV</contentType>
    </jobInfo>
    ```

    **note:** The batches for this job contain data in CSV format, so the `contentType` field is set to ZIP_CSV. For XML or JSON batches, use ZIP_XML or ZIP_JSON, respectively.

2.  Using a command-line window, execute this cURL command

    `curl https://instance.salesforce.com/services/async/68.0/job -H "X-SFDC-Session: sessionId" -H "Content-Type: application/xml; charset=UTF-8" -d @job.txt`

    **instance** is the portion of the `<serverUrl>` element and **sessionId** is the `<sessionId>` element that you noted in the login response. For more information about logging in, see [Step 1: Log In Using the SOAP API](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart-login.md).

    Salesforce returns an XML response with data such as the following.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <jobInfo
       xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <id>750D000000001SRIAY</id>
      <operation>insert</operation>
      <object>Attachment</object>
      <createdById>005D0000001B0VkIAK</createdById>
      <createdDate>2010-08-25T18:52:03.000Z</createdDate>
      <systemModstamp>2010-08-25T18:52:03.000Z</systemModstamp>
      <state>Open</state>
      <concurrencyMode>Parallel</concurrencyMode>
      <contentType>ZIP_CSV</contentType>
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

