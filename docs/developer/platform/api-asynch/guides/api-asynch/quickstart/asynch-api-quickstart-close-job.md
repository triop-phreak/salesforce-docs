---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 052ccc67f4e45d907a87e315c7c0c909f0bf0ea68fca5602f661852d628ebb78
title: "Step 4: Close the Job"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/quickstart/asynch-api-quickstart-close-job.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-close-job.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9514b7291ef0cfa28158a4ea0877b7a77be4c4da7580891ad46865d4fa7c842a
products:
  - Salesforce Platform
---

# Step 4: Close the Job

When you're finished submitting batches to Salesforce, close the job. Closing the job tells Salesforce that you're done submitting batches for the job, which allows the monitoring page in Salesforce to return more meaningful statistics on the progress of the job.

1.  Create a text file called close_job.txt containing the following text:

    ```xml
    <?xml version="1.0" encoding="UTF-8"?>
    <jobInfo xmlns="http://www.force.com/2009/06/asyncapi/dataload">
      <state>Closed</state>
    </jobInfo>
    ```

2.  Using a command-line window, execute the following cURL command:

    `curl https://instance.salesforce.com/services/async/68.0/job/jobId -H "X-SFDC-Session: sessionId" -H "Content-Type: application/xml; charset=UTF-8" -d @close_job.txt`

    **instance** is the portion of the `<serverUrl>` element and **sessionId** is the `<sessionId>` element that you noted in the login response. **jobId** is the job ID that was returned when you created the job.

    This cURL command updates the job resource state from `Open` to `Closed`.


**See Also**  


-   [Step Three: Close a Job](https://developer.salesforce.com/docs/platform/api-asynch/jobs/asynch-api-jobs-close.md)

