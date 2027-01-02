---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fce97329a4655ddd1f35e1e244d0b11f1cf939ccb98254bb69a2d2b87c8cd0f7
title: "Step 3: Add a Batch to the Job"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/quickstart/asynch-api-quickstart-add-batch.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-add-batch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 744304d92ff4cd9f5d32c1ea9283ee3e6d2a18db097b583e2668620fea760d2b
products:
  - Salesforce Platform
---

# Step 3: Add a Batch to the Job

After creating the job, you’re ready to create a batch of contact records. You send data in batches in separate HTTP POST requests. The URI for each request is similar to the one you used when creating the job, but you append `jobId/batch` to the URI.

Format the data as CSV, XML, or JSON if you’re not including binary attachments. For information about binary attachments, see [Load Binary Attachments](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/binary_intro.htm). For information about batch size limitations, see [Bulk API and Bulk API 2.0 Limits and Allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_bulkapi.htm).

This example shows CSV as this is the recommended format. It's your responsibility to divide up your data set in batches that fit within the limits. In this example, we keep it very simple with just a few records.

To add a batch to a job:

1.  Create a CSV file named data.csv with these two records.

    ```nolang
    FirstName,LastName,Department,Birthdate,Description
    Tom,Jones,Marketing,1940-06-07Z,"Self-described as ""the top"" branding guru on the West Coast"
    Ian,Dury,R&D,,"World-renowned expert in fuzzy logic design. 
    Influential in technology purchases."
    ```

    The value for the `Description` field in the last row spans multiple lines, so it’s wrapped in double quotes.

2.  Using a command-line window, execute this cURL command.

    `curl https://instance.salesforce.com/services/async/68.0/job/jobId/batch -H "X-SFDC-Session: sessionId" -H "Content-Type: text/csv; charset=UTF-8" --data-binary @data.csv`

    **instance** is the portion of the `<serverUrl>` element and **sessionId** is the `<sessionId>` element that you noted in the login response. **jobId** is the job ID that was returned when you created the job.

    Salesforce returns an XML response with data such as this.

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <batchInfo
       xmlns="http://www.force.com/2009/06/asyncapi/dataload">
     <id>751x00000000079AAA</id>
     <jobId>750x0000000005LAAQ</jobId>
     <state>Queued</state>
     <createdDate>2009-09-01T17:44:45.000Z</createdDate>
     <systemModstamp>2009-09-01T17:44:45.000Z</systemModstamp>
     <numberRecordsProcessed>0</numberRecordsProcessed>
     <numberRecordsFailed>0</numberRecordsFailed>
     <totalProcessingTime>0</totalProcessingTime>
     <apiActiveProcessingTime>0</apiActiveProcessingTime>
     <apexProcessingTime>0</apexProcessingTime>
    </batchInfo>
    ```

    Salesforce doesn’t parse the CSV content or otherwise validate the batch until later. The response only acknowledges that the batch was received.

3.  Note the value of the batch ID returned in the `<id>` element. You can use this batch ID later to check the status of the batch.

**See Also**  


-   [Prepare CSV Files](https://developer.salesforce.com/docs/platform/api-asynch/datafiles/datafiles-csv-preparing.md)
-   [Add a Batch to a Job](https://developer.salesforce.com/docs/platform/api-asynch/batches/asynch-api-batches-create.md)
-   [Limits](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-concepts-limits.md)

