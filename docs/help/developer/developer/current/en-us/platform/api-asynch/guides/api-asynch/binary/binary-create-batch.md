---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4129e32c74f23dd1809451fb9248d8195148f50d861c23fbd762568684fe0668
title: Create a Batch with Binary Attachments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/binary/binary-create-batch.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/binary-create-batch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff477280b30a83b70e25fb7c314bdff1f8868e7565506debc8295c1271668bf8
products:
  - Salesforce Platform
---

# Create a Batch with Binary Attachments

After creating the job, you’re ready to create a batch of Attachment records. You send data in batches in separate HTTP POST requests. In this example, you create and submit one batch.

To organize your data in different batches, see [General Guidelines for Data Loads](https://developer.salesforce.com/docs/platform/api-asynch/planning/asynch-api-planning-guidelines.md).

1.  [Create a zip batch file](https://developer.salesforce.com/docs/platform/api-asynch/guide/binary-create-zip.md).
2.  Name the file, making sure to maintain the ".zip" suffix. For this example, the file is named request.zip.
3.  Using a command-line window, execute this cURL command.

    `curl https://instance.salesforce.com/services/async/68.0/job/jobId/batch -H "X-SFDC-Session: sessionId" -H "Content-Type:zip/csv" --data-binary @request.zip`

    **instance** is the portion of the `<serverUrl>` element and **sessionId** is the `<sessionId>` element that you noted in the login response.**jobId** is the job ID that was returned when you created the job.

    **note:** The Content-type for the POST request is `zip/csv`. For XML or JSON batches, use `zip/xml` or `zip/json` instead.

    Salesforce returns an XML response with data such as this.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <batchInfo
       xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <id>751D000000003uwIAA</id>
      <jobId>750D000000001TyIAI</jobId>
      <state>Queued</state>
      <createdDate>2010-08-25T21:29:55.000Z</createdDate>
      <systemModstamp>2010-08-25T21:29:55.000Z</systemModstamp>
      <numberRecordsProcessed>0</numberRecordsProcessed>
      <numberRecordsFailed>0</numberRecordsFailed>
      <totalProcessingTime>0</totalProcessingTime>
      <apiActiveProcessingTime>0</apiActiveProcessingTime>
      <apexProcessingTime>0</apexProcessingTime>
    </batchInfo>
    ```

    Salesforce doesn’t parse the CSV content or otherwise validate the batch until later. The response only acknowledges that the batch was received.

4.  Note the value of the batch ID returned in the `<id>` element. You can use this batch ID later to check the status of the batch.

For details on proceeding to close the associated job, check batch status, and retrieve batch results, see the [Getting Started](https://developer.salesforce.com/docs/platform/api-asynch/quickstart/asynch-api-quickstart.md).

