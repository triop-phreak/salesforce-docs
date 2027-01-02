---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff2cfd7548c0398bc2132a2be81ec561750ddef017c7e2282d264f8788751afb
title: Load Binary Attachments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/binary/binary-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/binary-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35e3fe16f40f0dabdc1c6e3531eba9ddc5175da1176d00f78cf949902a11ca32
products:
  - Salesforce Platform
---

# Load Binary Attachments

The Bulk API can load binary attachments, which can be Attachment objects or Salesforce CRM Content.

-   **[Create a request.txt File](https://developer.salesforce.com/docs/platform/api-asynch/guide/binary-create-request-file.md)**  


    A batch is represented by a zip file, which contains a CSV, XML, or JSON file called request.txt that contains references to the binary attachments and the binary attachments themselves. This differs from CSV, XML, or JSON batch files that don’t include binary attachments. These batch files don’t need a zip or a request.txt file.

-   **[Create a Zip Batch File with Binary Attachments](https://developer.salesforce.com/docs/platform/api-asynch/guide/binary-create-zip.md)**  


    To submit your binary attachments as a batch, you create a zip batch file .

-   **[Create a Job for Batches with Binary Attachments](https://developer.salesforce.com/docs/platform/api-asynch/guide/binary-create-job.md)**  


    You can use cURL to create a job for batches containing Attachment records.

-   **[Create a Batch with Binary Attachments](https://developer.salesforce.com/docs/platform/api-asynch/guide/binary-create-batch.md)**  


    After creating the job, you’re ready to create a batch of Attachment records. You send data in batches in separate HTTP POST requests. In this example, you create and submit one batch.


