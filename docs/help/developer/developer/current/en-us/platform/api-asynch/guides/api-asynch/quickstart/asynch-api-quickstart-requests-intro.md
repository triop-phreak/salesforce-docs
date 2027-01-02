---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83e24e79a95c66cc1e4f5b05a940ddba9d170234d31b97f15df5869d31f931b2
title: Walkthrough Sending HTTP Requests with cURL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/quickstart/asynch-api-quickstart-requests-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-requests-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e576b3df3876774219e9278a635db48931f87be25c1f2970a782ee899d87de9
products:
  - Salesforce Platform
---

# Walkthrough Sending HTTP Requests with cURL

With cURL now configured, you can start sending HTTP requests to the Bulk API.

You send HTTP requests to a URI to perform operations with Bulk API. The URI where you send HTTP requests has this format:

https://Web_Services_SOAP_endpoint_hostame`/services/async/`APIversion/Resource_address

The part after the API version (Resource_address) varies depending on the job or batch being processed.

The easiest way to start using the Bulk API is to enable it for processing records in Data Loader using CSV files. If you use Data Loader, you don't need to craft your own HTTP requests or write your own client application. For an example of writing a client application using Java, see [Sample Client Application Using Java](https://developer.salesforce.com/docs/platform/api-asynch/code/asynch-api-code.md).

-   **[Step 1: Log In Using the SOAP API](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-login.md)**  


    The Bulk API doesn't provide a login operation, so you must use SOAP API to log in.

-   **[Step 2: Create a Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-create-job.md)**  


    Before you can load data, you first create a job. The job specifies the type of object, such as Contact, that you’re loading and the operation that you’re performing, such as query, queryAll, insert, update, upsert, or delete. A job also grants you some control over the data load process. For example, you can abort a job that is in progress.

-   **[Step 3: Add a Batch to the Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-add-batch.md)**  


    After creating the job, you’re ready to create a batch of contact records. You send data in batches in separate HTTP POST requests. The URI for each request is similar to the one you used when creating the job, but you append `jobId/batch` to the URI.

-   **[Step 4: Close the Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-close-job.md)**  


    When you're finished submitting batches to Salesforce, close the job. Closing the job tells Salesforce that you're done submitting batches for the job, which allows the monitoring page in Salesforce to return more meaningful statistics on the progress of the job.

-   **[Step 5: Check Batch Status](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-check-status.md)**  


    You can check the status of an individual batch by running this cURL command.

-   **[Step 6: Retrieve Batch Results](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-retrieve-results.md)**  


    When a batch is `Completed`, you must retrieve the batch result to see the status of individual records.


**See Also**  


-   [About URIs](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-about-uri.md)

