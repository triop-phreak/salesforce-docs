---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a4229b4bc600e4f16477cc5b09c261937315fb81c25a60d75a9df43e3eb09d9
title: Bulk API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/api-asynch-introduction-bulk-api.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/api-asynch-introduction-bulk-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 365dea9713ab9aba20efdbe741b3e2d7483ca3ddfd4281053227c07bbb5c8d0c
products:
  - Salesforce Platform
---

# Bulk API

Bulk API is the predecessor to the current Bulk API 2.0. Although Bulk API gives you more fine-grained control over the specifics of jobs and batches, its work-flow is more complex than Bulk API 2.0. If the feature set and limits are a unique match to your project requirements, use Bulk API.

-   **[How Bulk API Works](https://developer.salesforce.com/docs/platform/api-asynch/guide/api-asynch-introduction-how-bulk-api-works.md)**  


    You process a set of records by creating a job that contains one or more batches.

-   **[Quick Start: Bulk API](https://developer.salesforce.com/docs/platform/api-asynch/guide/jobs/asynch-api-jobs-intro.md)**  


    You process a set of records by creating a job that contains one or more batches. The job specifies which object is being processed and what type of operation is being used. Ingest jobs are defined by CSV, XML, JSON, or binary attachments. Query jobs are defined by a SOQL statement.

-   **[Bulk API Ingest](https://developer.salesforce.com/docs/platform/api-asynch/guide/api-asynch-bulk-ingest.md)**  


    With Bulk API, you can insert, update, or upsert large data sets into your Salesforce org. Prepare a CSV, XML, or JSON file representation of the data you want to upload, create a job, upload job data, and let Salesforce take care of the rest.

-   **[Bulk API Query](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-bulk-query-intro.md)**  


    Use bulk query to efficiently query large data sets and reduce the number of API requests. A bulk query can retrieve up to 15 GB of data, divided into 15 files of 1 GB each. The data formats supported are CSV, XML, and JSON.

-   **[Headers](https://developer.salesforce.com/docs/platform/api-asynch/guide/headers/async-api-headers.md)**  


    These are the custom HTTP request and response headers that are used for Bulk API.

-   **[Limits](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-concepts-limits.md)**  


    Note the following limits specific to Bulk API.

-   **[Bulk API Reference](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-reference.md)**  


    These are the supported resources for the Bulk API, as well as the details on errors and processing limits.

-   **[Sample Client Application Using Java](https://developer.salesforce.com/docs/platform/api-asynch/guide/code/asynch-api-code.md)**  


    Use this code sample to create a test client application that inserts a number of account records using the REST-based Bulk API.

-   **[Map Data Fields](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-mapping.md)**  


    To use Bulk API to import data that was exported directly from Microsoft Outlook, Google Contacts, and other third-party sources, map data fields in any CSV import file to Salesforce data fields. It's not necessary for the CSV import file to be Bulk API-compatible.

-   **[Bulk API End-of-Life Policy](https://developer.salesforce.com/docs/platform/api-asynch/api-bulk-v2/introduction/bulk-common-api-end-of-life.md)**  


    See which Bulk API versions are supported, unsupported, or unavailable.


