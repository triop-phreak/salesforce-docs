---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3998fffc865567f7431fe59b9837e6e78e58222602d8fba01154f4f6f19f8e18
title: Introduction to Bulk API 2.0 and Bulk API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/asynch-api-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b91f0b70e4782fd1fe50de785dd5363d4b635a4ec0288d6805590068ec0a8ddb
products:
  - Salesforce Platform
---

# Introduction to Bulk API 2.0 and Bulk API

Both Salesforce Bulk APIs are based on REST principles and are optimized for working with large sets of data. Use them to insert, update, upsert, or delete many records *asynchronously*. You submit a request and come back for the results later. Salesforce processes the request in the background.

Any data operation that includes more than 2,000 records is a good candidate for Bulk API 2.0 to successfully prepare, execute, and manage an *asynchronous* workflow that uses the Bulk framework. Jobs with fewer than 2,000 records should involve “bulkified” *synchronous* calls in REST (for example, Composite) or SOAP. 

Using Bulk API 2.0 or Bulk API requires basic familiarity with software development, web services, and the Salesforce user interface. Because both Bulk APIs are asynchronous, Salesforce doesn’t guarantee a service level agreement.

-   **[What’s the Difference Between Bulk API 2.0 and Bulk API?](https://developer.salesforce.com/docs/platform/api-asynch/api-bulk-v2/introduction/bulk-common-diff-two-versions.md)**  


    Although Bulk API 2.0's predecessor, “Bulk API”, is available, use Bulk API 2.0 instead of Bulk API if you want a more streamlined workflow. Bulk API 2.0 provides a simple interface to load large amounts of data into your Salesforce org and to perform bulk queries on your org data. Its design is more consistent and better integrated with other Salesforce APIs. Bulk API 2.0 also has the advantage of future innovation.


